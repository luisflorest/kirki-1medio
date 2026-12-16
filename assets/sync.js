(function () {
  'use strict';

  if (location.protocol === 'file:') return;

  var CLAVE_AVANCE = 'kirki:v1';
  var CLAVE_CODIGO = 'kirki:codigo-familia';
  var codigo = '';
  try { codigo = localStorage.getItem(CLAVE_CODIGO) || ''; } catch (err) {}

  var temporizador, enCurso = false, pendiente = false;

  async function subir(codigoUsado, estado) {
    var progreso = Object.assign({}, estado, { padres: Object.assign({}, estado.padres) });
    delete progreso.padres.pin;
    var cuerpo = JSON.stringify({ accion: 'subir', codigo: codigoUsado, progreso: progreso });
    var respuesta, datos;
    try {
      respuesta = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: cuerpo,
        keepalive: document.visibilityState === 'hidden' && new TextEncoder().encode(cuerpo).length <= 64000,
        signal: AbortSignal.timeout(12000)
      });
      datos = await respuesta.json();
    } catch (err) {
      throw new Error('No pudimos conectar. Revisa tu conexión e inténtalo de nuevo.');
    }
    if (!respuesta.ok) {
      var error = new Error(datos.error || 'No se pudo vincular. Intenta de nuevo.');
      error.status = respuesta.status;
      throw error;
    }
    return datos.premios;
  }

  function aplicarPremios(premios) {
    if (!Array.isArray(premios)) return;
    var validos = premios.filter(function (premio) {
      return premio && typeof premio.nombre === 'string' && Number.isSafeInteger(premio.costo) && premio.costo >= 0;
    });
    document.dispatchEvent(new CustomEvent('kirki:premios', { detail: validos }));
  }

  function reagendar(ms) {
    clearTimeout(temporizador);
    temporizador = setTimeout(sincronizar, ms);
  }

  async function sincronizar() {
    clearTimeout(temporizador);
    if (!codigo || enCurso) return;
    enCurso = true;
    pendiente = false;
    try {
      var guardado = localStorage.getItem(CLAVE_AVANCE);
      if (guardado) aplicarPremios(await subir(codigo, JSON.parse(guardado)));
    } catch (err) {
      if (err.status === 401) {
        codigo = '';
        try { localStorage.removeItem(CLAVE_CODIGO); } catch (e) {}
        document.dispatchEvent(new Event('kirki:vinculo'));
      } else if (!pendiente && (!err.status || err.status >= 500 || err.status === 429)) {
        reagendar(30000);
      }
    } finally {
      enCurso = false;
      if (pendiente && codigo) reagendar(700);
    }
  }

  function programar() {
    if (!codigo) return;
    pendiente = true;
    reagendar(700);
  }

  async function vincular(entrada, estado) {
    var nuevo = entrada.trim().toUpperCase();
    if (!/^[A-HJ-NP-Z2-9]{8}$/.test(nuevo)) throw new Error('Ingresa los 8 caracteres del código familiar.');
    var premios = await subir(nuevo, estado);
    try { localStorage.setItem(CLAVE_CODIGO, nuevo); }
    catch (err) { throw new Error('El navegador no pudo guardar el código familiar.'); }
    codigo = nuevo;
    aplicarPremios(premios);
    document.dispatchEvent(new Event('kirki:vinculo'));
  }

  function sincronizarAhora() {
    if (!codigo) return;
    pendiente = true;
    sincronizar();
  }

  window.KirkiSync = { vincular: vincular, vinculado: function () { return Boolean(codigo); }, programar: programar };
  document.addEventListener('visibilitychange', sincronizarAhora);
  window.addEventListener('online', sincronizarAhora);
  programar();
})();
