import { get, put } from '@vercel/blob';
import { randomBytes, randomInt, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derivar = promisify(scrypt);
const ALFABETO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const MAX_PROGRESO = 300_000;
const MAX_PREMIOS = 20;

function json(datos, status = 200) {
  return Response.json(datos, { status, headers: { 'Cache-Control': 'private, no-store' } });
}

function objeto(valor) {
  return valor !== null && typeof valor === 'object' && !Array.isArray(valor);
}

function claveValida(clave) {
  return typeof clave === 'string' && clave.length >= 6 && clave.length <= 256;
}

function coincideCodigo(codigo, esperado) {
  if (typeof codigo !== 'string' || codigo.length !== 8 || !/^[A-HJ-NP-Z2-9]{8}$/i.test(codigo)) return false;
  return timingSafeEqual(Buffer.from(codigo.toUpperCase()), Buffer.from(esperado));
}

function validarPremios(premios) {
  if (!Array.isArray(premios) || premios.length > MAX_PREMIOS) return null;
  const lista = [];
  for (const premio of premios) {
    if (!objeto(premio) || typeof premio.nombre !== 'string') return null;
    const nombre = premio.nombre.trim();
    const { costo } = premio;
    if (!nombre || nombre.length > 40 || !Number.isInteger(costo) || costo < 0 || costo > 1_000_000) return null;
    lista.push({ nombre, costo });
  }
  return lista;
}

export function crearHandler(storage) {
  return async function handler(request) {
    if (request.method !== 'POST') return json({ error: 'Usa POST.' }, 405);
    if (!storage) return json({ error: 'La sincronización no está habilitada.' }, 503);

    let datos;
    try {
      const cuerpo = await request.text();
      if (Buffer.byteLength(cuerpo) > MAX_PROGRESO + 4096) {
        return json({ error: 'El avance supera el límite de 300 KB.' }, 413);
      }
      datos = JSON.parse(cuerpo);
    } catch {
      return json({ error: 'La solicitud debe contener JSON válido.' }, 400);
    }
    if (!objeto(datos) || !['estado', 'crear', 'padre', 'premios', 'subir'].includes(datos.accion)) {
      return json({ error: 'Acción inválida.' }, 400);
    }

    try {
      const config = await storage.read('config');
      const { accion, clave } = datos;
      if (accion === 'estado') return json({ configurado: Boolean(config) });
      if (accion === 'crear') {
        const conflicto = () => json({ error: 'Ya existe una clave familiar. Ingresa con esa clave.' }, 409);
        if (config) return conflicto();
        if (!claveValida(clave)) return json({ error: 'La clave debe tener entre 6 y 256 caracteres.' }, 400);

        let codigo;
        do {
          codigo = Array.from({ length: 8 }, () => ALFABETO[randomInt(ALFABETO.length)]).join('');
        } while (coincideCodigo(clave, codigo));
        const sal = randomBytes(16).toString('hex');
        const hash = (await derivar(clave, sal, 64)).toString('hex');
        try {
          await storage.write('config', { sal, hash, codigo }, { overwrite: false });
        } catch (error) {
          if (await storage.read('config')) return conflicto();
          throw error;
        }
        return json({ codigo });
      }

      if (!config) return json({ error: 'Código o clave incorrectos.' }, 401);
      if (accion === 'subir') {
        if (!coincideCodigo(datos.codigo, config.codigo)) return json({ error: 'Código familiar incorrecto.' }, 401);
        const progreso = datos.progreso;
        if (!objeto(progreso)) return json({ error: 'El formato del avance es inválido.' }, 400);
        if (objeto(progreso.padres)) delete progreso.padres.pin;
        if (Buffer.byteLength(JSON.stringify(progreso)) > MAX_PROGRESO) {
          return json({ error: 'El avance supera el límite de 300 KB.' }, 413);
        }
        const premios = (await storage.read('premios')) ?? [];
        await storage.write('progreso', { progreso, actualizado: new Date().toISOString() });
        return json({ premios });
      }

      if (!claveValida(clave) || coincideCodigo(clave, config.codigo) ||
          !timingSafeEqual(await derivar(clave, config.sal, 64), Buffer.from(config.hash, 'hex'))) {
        return json({ error: 'Clave incorrecta.' }, 401);
      }
      if (accion === 'premios') {
        const premios = validarPremios(datos.premios);
        if (!premios) return json({ error: 'Revisa los nombres y los costos de los premios.' }, 400);
        await storage.write('premios', premios);
        return json({ premios });
      }

      const [avance, premios] = await Promise.all([storage.read('progreso'), storage.read('premios')]);
      return json({
        codigo: config.codigo,
        progreso: avance?.progreso ?? null,
        actualizado: avance?.actualizado ?? null,
        premios: premios ?? []
      });
    } catch (error) {
      console.error('/api/sync:', error?.name);
      return json({ error: 'No se pudo sincronizar. Intenta de nuevo en un rato.' }, 500);
    }
  };
}

const blob = {
  async read(nombre) {
    try {
      const resultado = await get('kirki/' + nombre + '.json', { access: 'private', useCache: false });
      return resultado?.stream ? await new Response(resultado.stream).json() : null;
    } catch (error) {
      if (error?.name === 'BlobNotFoundError' || error?.statusCode === 404) return null;
      throw error;
    }
  },
  write(nombre, valor, { overwrite = true } = {}) {
    return put('kirki/' + nombre + '.json', JSON.stringify(valor), {
      access: 'private',
      allowOverwrite: overwrite,
      addRandomSuffix: false,
      contentType: 'application/json'
    });
  }
};

export function POST(request) {
  return crearHandler(process.env.BLOB_READ_WRITE_TOKEN ? blob : null)(request);
}
