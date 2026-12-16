/* Kirki · motor de misiones (scripts clásicos, funciona con file://) */
(function (raiz) {
  'use strict';

  /* ================= Reglas puras (sin DOM ni almacenamiento global) ================= */
  var CLAVE = 'kirki:v1';
  var XP_PRIMERO = 100;
  var XP_SEGUNDO = 40;
  var UMBRAL_RAPIDO_MS = 4000;
  var APROBACION = 0.8;
  var XP_POR_NIVEL = 400;
  var ETAPAS = ['gancho', 'descubre', 'experimenta', 'desafio', 'botin'];

  function clonar(o) { return JSON.parse(JSON.stringify(o)); }

  function temasDe(mision) {
    var vistos = [];
    (mision.desafio || []).forEach(function (q) { if (vistos.indexOf(q.tema) < 0) vistos.push(q.tema); });
    return vistos;
  }

  function buscarPregunta(mision, id) {
    var l = mision.desafio || [];
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }

  /* Pregunta del tema menos usada que no esté excluida (empate: orden del contenido). */
  function elegirPregunta(mision, prog, tema, excluir) {
    var mejor = null, mejorUsos = Infinity;
    (mision.desafio || []).forEach(function (q) {
      if (q.tema !== tema || excluir.indexOf(q.id) >= 0) return;
      var u = prog.usos[q.id] || 0;
      if (u < mejorUsos) { mejor = q.id; mejorUsos = u; }
    });
    return mejor;
  }

  function nuevaActual(id) { return { id: id, intentos: 0, resuelta: false, ultimo: null, orden: null }; }

  function progresoVacio() {
    return {
      etapa: 'gancho', etapaMax: 0, descubreIdx: 0, simListo: false,
      ronda: 0, cola: [], pos: 0, actual: null, resultados: {}, usos: {},
      historial: [], terminada: false, aprobada: false, ultimaEvaluacion: null, xpRonda: 0
    };
  }

  /* Ronda: 1 pregunta por tema; en reintentos se eligen las variantes menos usadas. El historial se conserva. */
  function nuevaRonda(prog, mision) {
    var p = clonar(prog);
    p.ronda = (p.ronda || 0) + 1;
    p.cola = []; p.resultados = {}; p.pos = 0; p.terminada = false; p.xpRonda = 0; p.ultimaEvaluacion = null;
    temasDe(mision).forEach(function (tema) {
      var id = elegirPregunta(mision, p, tema, []);
      if (id) { p.cola.push({ id: id, tema: tema, primaria: true }); p.usos[id] = (p.usos[id] || 0) + 1; }
    });
    p.actual = p.cola.length ? nuevaActual(p.cola[0].id) : null;
    return p;
  }

  function normalizarNumero(v) {
    if (typeof v === 'number') return v;
    var s = String(v == null ? '' : v).trim().replace(/\s/g, '').replace(',', '.');
    return s === '' ? NaN : Number(s);
  }

  /* respuesta: alternativas -> índice original; numero -> valor; ordenar/unir -> arreglo de índices originales. */
  function evaluarRespuesta(q, respuesta) {
    if (!q) return false;
    if (q.tipo === 'alternativas') return respuesta === q.correcta;
    if (q.tipo === 'numero') {
      var n = normalizarNumero(respuesta);
      return !isNaN(n) && Math.abs(n - Number(q.respuesta)) <= Number(q.tolerancia || 0) + 1e-9;
    }
    if (q.tipo === 'ordenar' || q.tipo === 'unir') {
      var largo = q.tipo === 'ordenar' ? q.items.length : q.pares.length;
      if (!respuesta || respuesta.length !== largo) return false;
      for (var i = 0; i < largo; i++) if (respuesta[i] !== i) return false;
      return true;
    }
    return false;
  }

  /*
   * Registra un envío de la pregunta actual. Devuelve { prog, out }.
   * out.estado: 'acierto' | 'adivinacion' | 'pista' | 'explicacion'
   */
  function responder(prog, mision, correcta, ms, ahora) {
    var p = clonar(prog);
    var a = p.actual;
    if (!a || a.resuelta) return { prog: p, out: null };
    var entrada = p.cola[p.pos];
    var q = buscarPregunta(mision, a.id);
    a.intentos += 1;
    var primero = a.intentos === 1;
    var rapido = primero && ms < UMBRAL_RAPIDO_MS;
    var out = { correcta: !!correcta, xp: 0, rapido: rapido, estado: '', encolada: null, resuelta: false, dominada: false };
    var encolar = false;

    if (correcta) {
      out.resuelta = true;
      if (primero && rapido) { out.estado = 'adivinacion'; encolar = true; }
      else if (primero) { out.estado = 'acierto'; out.xp = XP_PRIMERO; out.dominada = true; }
      else { out.estado = 'acierto'; out.xp = XP_SEGUNDO; }
    } else if (primero) {
      out.estado = 'pista';
    } else {
      out.estado = 'explicacion'; out.resuelta = true; encolar = true;
    }

    // una pregunta ya resuelta antes no vuelve a pagar: si no, reintentar da XP infinito
    if (p.historial.some(function (h) { return h.id === a.id && h.resuelta; })) out.xp = 0;

    if (encolar) {
      var id =elegirPregunta(mision, p, entrada.tema, p.cola.map(function (e) { return e.id; }));
      if (id) {
        p.cola.push({ id: id, tema: entrada.tema, primaria: false });
        p.usos[id] = (p.usos[id] || 0) + 1;
        out.encolada = id;
      }
    }

    p.historial.push({
      id: a.id, tema: q ? q.tema : entrada.tema, ronda: p.ronda, intento: a.intentos,
      correcta: !!correcta, ms: Math.max(0, Math.round(ms)), rapido: rapido, xp: out.xp,
      resuelta: out.resuelta, dominada: out.dominada, t: ahora || 0
    });

    if (out.resuelta) {
      a.resuelta = true;
      if (entrada.primaria) p.resultados[entrada.tema] = out.dominada;
      p.xpRonda += out.xp;
    }
    a.ultimo = out;
    return { prog: p, out: out };
  }

  function evaluarRonda(prog, mision) {
    var temas = temasDe(mision);
    var aciertos = temas.filter(function (t) { return prog.resultados[t] === true; }).length;
    var pct = temas.length ? aciertos / temas.length : 0;
    return { aciertos: aciertos, total: temas.length, pct: pct, aprobada: temas.length > 0 && pct >= APROBACION - 1e-9 };
  }

  function avanzar(prog, mision) {
    var p = clonar(prog);
    if (!p.actual || !p.actual.resuelta) return p;
    p.pos += 1;
    if (p.pos < p.cola.length) {
      p.actual = nuevaActual(p.cola[p.pos].id);
    } else {
      p.actual = null; p.terminada = true;
      p.ultimaEvaluacion = evaluarRonda(p, mision);
      if (p.ultimaEvaluacion.aprobada) p.aprobada = true;
    }
    return p;
  }

  function estadoVacio() {
    return {
      v: 1,
      perfil: { avatar: null, xp: 0, xpGastado: 0, racha: 0, ultimoDia: null, dias: [], insignias: [], cartas: [], canjes: [], tiempoMs: 0, seguidas: 0 },
      padres: { pin: null, premios: [] },
      misiones: {}
    };
  }

  function fusionar(base, datos) {
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return base;
    Object.keys(datos).forEach(function (k) {
      var b = base[k], d = datos[k];
      if (b && typeof b === 'object' && !Array.isArray(b) && d && typeof d === 'object' && !Array.isArray(d)) base[k] = fusionar(b, d);
      else base[k] = d;
    });
    return base;
  }

  function cargar(storage) {
    try {
      var raw = storage && storage.getItem(CLAVE);
      if (!raw) return estadoVacio();
      var e = fusionar(estadoVacio(), JSON.parse(raw));
      Object.keys(e.misiones).forEach(function (k) { e.misiones[k] = fusionar(progresoVacio(), e.misiones[k]); });
      return e;
    } catch (err) { return estadoVacio(); }
  }

  function guardar(storage, estado) {
    try { storage.setItem(CLAVE, JSON.stringify(estado)); return true; } catch (err) { return false; }
  }

  function hoyISO(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  function diaAnterior(iso) {
    var p = iso.split('-').map(Number);
    return hoyISO(new Date(p[0], p[1] - 1, p[2] - 1));
  }

  function actualizarRacha(perfil, hoy) {
    var r = clonar(perfil);
    if (r.ultimoDia === hoy) return r;
    r.racha = r.ultimoDia === diaAnterior(hoy) ? (r.racha || 0) + 1 : 1;
    r.ultimoDia = hoy;
    if (r.dias.indexOf(hoy) < 0) r.dias.push(hoy);
    return r;
  }

  function nivelDe(xp) {
    xp = Math.max(0, xp || 0);
    return { nivel: Math.floor(xp / XP_POR_NIVEL) + 1, enNivel: xp % XP_POR_NIVEL, paraSubir: XP_POR_NIVEL };
  }

  function hashPin(pin) {
    var h = 5381, s = 'kirki-' + pin;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return 'h' + h.toString(36);
  }

  function estadisticasPorTema(prog, mision) {
    return temasDe(mision).map(function (tema) {
      var h = prog.historial.filter(function (x) { return x.tema === tema; });
      var resueltas = h.filter(function (x) { return x.resuelta; });
      var suma = resueltas.reduce(function (s, x) { return s + x.ms; }, 0);
      return {
        tema: tema,
        aciertosPrimero: h.filter(function (x) { return x.intento === 1 && x.correcta && !x.rapido; }).length,
        errores: h.filter(function (x) { return !x.correcta; }).length,
        tiempoMedioMs: resueltas.length ? Math.round(suma / resueltas.length) : 0,
        alertas: h.filter(function (x) { return x.rapido; }).length,
        preguntas: resueltas.length
      };
    });
  }

  var Reglas = {
    CLAVE: CLAVE, XP_PRIMERO: XP_PRIMERO, XP_SEGUNDO: XP_SEGUNDO, UMBRAL_RAPIDO_MS: UMBRAL_RAPIDO_MS, APROBACION: APROBACION,
    ETAPAS: ETAPAS, temasDe: temasDe, buscarPregunta: buscarPregunta, elegirPregunta: elegirPregunta,
    progresoVacio: progresoVacio, nuevaRonda: nuevaRonda, evaluarRespuesta: evaluarRespuesta, responder: responder,
    evaluarRonda: evaluarRonda, avanzar: avanzar, estadoVacio: estadoVacio, cargar: cargar, guardar: guardar,
    hoyISO: hoyISO, diaAnterior: diaAnterior, actualizarRacha: actualizarRacha, nivelDe: nivelDe, hashPin: hashPin,
    estadisticasPorTema: estadisticasPorTema, normalizarNumero: normalizarNumero
  };
  raiz.KirkiReglas = Reglas;
  if (typeof module === 'object' && module.exports) module.exports = Reglas;
  if (typeof document === 'undefined') return;

  /* ================= Interfaz ================= */
  var M = raiz.MISION;
  var app = document.getElementById('app');
  var barra = document.getElementById('barra-mision');
  var modal = document.getElementById('modal');
  var memoria = {};
  var almacen = (function () {
    try { var k = '__kirki_test'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return localStorage; }
    catch (e) { return { getItem: function (k) { return memoria[k] || null; }, setItem: function (k, v) { memoria[k] = String(v); } }; }
  })();
  var E = cargar(almacen);
  var vista = 'portada';
  var simActivo = null;
  var tMostrada = 0, claveMostrada = '';
  var respuestaUI = null;
  var reducido = raiz.matchMedia && raiz.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var NIVELES = ['Grumete', 'Aprendiz de campo', 'Rastreador de huellas', 'Naturalista', 'Cartógrafo del Beagle', 'Capitán de expedición', 'Leyenda de la evolución'];
  var INSIGNIAS = [
    { id: 'zarpe', icono: '🧭', nombre: 'Zarpe', desc: 'Empezaste tu primera expedición' },
    { id: 'cuaderno', icono: '📓', nombre: 'Cuaderno lleno', desc: 'Leíste todas las páginas de Descubre' },
    { id: 'ojo', icono: '🐦', nombre: 'Ojo de pájaro', desc: 'Completaste el simulador de polillas' },
    { id: 'certero', icono: '🎯', nombre: 'Racha certera', desc: '3 aciertos seguidos al primer intento' },
    { id: 'darwin', icono: '🦊', nombre: 'Discípulo de Darwin', desc: 'Aprobaste la misión Darwin en Chile' },
    { id: 'constancia', icono: '🔥', nombre: 'Constancia', desc: 'Estudiaste 3 días seguidos' }
  ];
  var TERRITORIOS = [
    { ramo: 'Biología', icono: '🌿', activo: true },
    { ramo: 'Matemática', icono: '📐' }, { ramo: 'Lenguaje', icono: '📜' }, { ramo: 'Historia', icono: '🏛️' },
    { ramo: 'Física', icono: '⚡' }, { ramo: 'Química', icono: '⚗️' }, { ramo: 'Inglés', icono: '🗺️' }
  ];
  var NOMBRES_ETAPA = { gancho: 'Gancho', descubre: 'Descubre', experimenta: 'Experimenta', desafio: 'Desafío', botin: 'Botín' };

  var AVATARES = [
    { nombre: 'Zorro de Darwin', svg: '<circle cx="50" cy="50" r="48" fill="#2f6b4f"/><path d="M20 24l14 34 16 18 16-18 14-34-18 14H38z" fill="#d9772b"/><path d="M22 28l9 18 6-5zM78 28l-9 18-6-5z" fill="#6e3511"/><path d="M34 58l16 18 16-18-8-3-8 6-8-6z" fill="#fff4e0"/><circle cx="40" cy="52" r="3.6" fill="#1b1b1b"/><circle cx="60" cy="52" r="3.6" fill="#1b1b1b"/><circle cx="41" cy="51" r="1.1" fill="#fff"/><circle cx="61" cy="51" r="1.1" fill="#fff"/><ellipse cx="50" cy="71" rx="3.6" ry="2.8" fill="#1b1b1b"/>' },
    { nombre: 'Pingüino de Humboldt', svg: '<circle cx="50" cy="50" r="48" fill="#4f8fa8"/><ellipse cx="50" cy="58" rx="27" ry="31" fill="#1f2328"/><path d="M30 50q20-26 40 0-6 24-20 26-14-2-20-26z" fill="#fff"/><path d="M36 50q14-14 28 0-4 12-14 13-10-1-14-13z" fill="#1f2328"/><circle cx="43" cy="49" r="3" fill="#fff"/><circle cx="57" cy="49" r="3" fill="#fff"/><circle cx="43" cy="49" r="1.6" fill="#111"/><circle cx="57" cy="49" r="1.6" fill="#111"/><path d="M44 56h12l-6 10z" fill="#e8a33d"/><circle cx="50" cy="84" r="5" fill="#f2a7a0" opacity=".7"/>' },
    { nombre: 'Cóndor andino', svg: '<circle cx="50" cy="50" r="48" fill="#c98f3a"/><ellipse cx="50" cy="84" rx="34" ry="14" fill="#fbf6ea"/><ellipse cx="50" cy="50" rx="19" ry="23" fill="#4d3f3f"/><path d="M38 30q12-12 24 0-6 5-12 3-6 2-12-3z" fill="#8d3131"/><circle cx="43" cy="46" r="3.2" fill="#f1d27a"/><circle cx="43" cy="46" r="1.5" fill="#111"/><path d="M50 50q18 4 10 18-4-7-12-7z" fill="#e9dcb8"/><path d="M28 74q22 12 44 0" stroke="#1f1a1a" stroke-width="5" fill="none"/>' },
    { nombre: 'Huemul', svg: '<circle cx="50" cy="50" r="48" fill="#6b8f3a"/><path d="M36 28L28 8M30 18l-8-2M64 28l8-20M70 18l8-2" stroke="#efe2c0" stroke-width="4" stroke-linecap="round"/><path d="M24 36l14 6-4 8zM76 36l-14 6 4 8z" fill="#8a5a34"/><path d="M34 34q16-10 32 0l-4 34q-12 12-24 0z" fill="#a8703f"/><path d="M40 62q10 10 20 0l-2 9q-8 6-16 0z" fill="#3b2a1e"/><circle cx="41" cy="48" r="3.4" fill="#1b1b1b"/><circle cx="59" cy="48" r="3.4" fill="#1b1b1b"/><circle cx="42" cy="47" r="1" fill="#fff"/><circle cx="60" cy="47" r="1" fill="#fff"/>' },
    { nombre: 'Picaflor de Juan Fernández', svg: '<circle cx="50" cy="50" r="48" fill="#b5523b"/><path d="M58 50L96 40l-38 16z" fill="#2b2622"/><circle cx="44" cy="52" r="20" fill="#2f8f5b"/><path d="M26 44q18-26 36 0-18-8-36 0z" fill="#f2b33d"/><circle cx="50" cy="48" r="3.6" fill="#111"/><circle cx="51" cy="47" r="1.2" fill="#fff"/><path d="M30 62q14 14 28 4-14 0-28-4z" fill="#1f6b43"/>' },
    { nombre: 'Puma', svg: '<circle cx="50" cy="50" r="48" fill="#355c7d"/><circle cx="28" cy="30" r="9" fill="#c99a5b"/><circle cx="72" cy="30" r="9" fill="#c99a5b"/><circle cx="28" cy="30" r="4" fill="#5e3f1e"/><circle cx="72" cy="30" r="4" fill="#5e3f1e"/><ellipse cx="50" cy="52" rx="26" ry="25" fill="#d6a868"/><ellipse cx="50" cy="66" rx="13" ry="10" fill="#fff4e0"/><path d="M38 47q4-4 8 0M54 47q4-4 8 0" stroke="#2a1d0e" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M45 60h10l-5 5z" fill="#7a3d3d"/><path d="M50 65v4" stroke="#7a3d3d" stroke-width="2"/>' }
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function svgAvatar(i, clase) {
    var a = AVATARES[i] || AVATARES[0];
    return '<svg class="' + (clase || 'avatar') + '" viewBox="0 0 100 100" role="img" aria-label="' + esc(a.nombre) + '">' + a.svg + '</svg>';
  }
  function foto(src, clase, alt) {
    return '<div class="foto ' + (clase || '') + '"' + (alt ? ' role="img" aria-label="' + esc(alt) + '"' : '') + '>' +
      (src ? '<img src="' + esc(src) + '" alt="" onerror="this.remove()">' : '') + '</div>';
  }
  function barajar(n, distintoDeIdentidad) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(i);
    for (var intento = 0; intento < 8; intento++) {
      for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; }
      if (!distintoDeIdentidad || n < 2 || a.some(function (v, x) { return v !== x; })) break;
    }
    return a;
  }
  function persistir() { guardar(almacen, E); }
  function P() {
    if (!E.misiones[M.id]) E.misiones[M.id] = progresoVacio();
    return E.misiones[M.id];
  }
  function fijarP(p) { E.misiones[M.id] = p; persistir(); }
  function xpDisponible() { return Math.max(0, E.perfil.xp - (E.perfil.xpGastado || 0)); }
  function nombreNivel(n) { return NIVELES[Math.min(n - 1, NIVELES.length - 1)]; }
  function fmtTiempo(ms) {
    var s = Math.round(ms / 1000);
    if (s < 60) return s + ' s';
    var m = Math.floor(s / 60);
    if (m < 60) return m + ' min ' + (s % 60) + ' s';
    return Math.floor(m / 60) + ' h ' + (m % 60) + ' min';
  }
  function fmtFecha(iso) {
    var p = iso.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }

  function toast(html, tipo) {
    var cont = document.getElementById('toasts');
    var d = document.createElement('div');
    d.className = 'toast ' + (tipo || '');
    d.innerHTML = html;
    cont.appendChild(d);
    setTimeout(function () { d.classList.add('sale'); }, 3200);
    setTimeout(function () { d.remove(); }, 3800);
  }

  function otorgar(id) {
    if (E.perfil.insignias.indexOf(id) >= 0) return;
    E.perfil.insignias.push(id);
    persistir();
    var ins = INSIGNIAS.filter(function (x) { return x.id === id; })[0];
    if (ins) toast('<span class="toast-icono">' + ins.icono + '</span><span><b>¡Nueva insignia!</b> ' + esc(ins.nombre) + '</span>', 'oro');
  }

  function registrarEstudio() {
    var antes = E.perfil.ultimoDia;
    E.perfil = actualizarRacha(E.perfil, hoyISO());
    if (antes !== E.perfil.ultimoDia) persistir();
    if (E.perfil.racha >= 3) otorgar('constancia');
  }

  function confeti() {
    if (reducido) return;
    var c = document.getElementById('confeti');
    var ctx = c.getContext('2d');
    var w = c.width = innerWidth, h = c.height = innerHeight;
    var colores = ['#e8a33d', '#f6d36b', '#2f8f5b', '#b5523b', '#f4ecd8', '#4f8fa8'];
    var ps = [];
    for (var i = 0; i < 140; i++) {
      ps.push({ x: w / 2 + (Math.random() - .5) * w * .3, y: h * .45, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4,
        r: Math.random() * 6 + 4, a: Math.random() * 6, va: (Math.random() - .5) * .3, col: colores[i % colores.length] });
    }
    var t0 = performance.now();
    c.classList.add('activo');
    (function cuadro(t) {
      var dt = t - t0;
      ctx.clearRect(0, 0, w, h);
      ps.forEach(function (p) {
        p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        ctx.globalAlpha = Math.max(0, 1 - dt / 1800);
        ctx.fillStyle = p.col; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
        ctx.restore();
      });
      if (dt < 1800) requestAnimationFrame(cuadro);
      else { ctx.clearRect(0, 0, w, h); c.classList.remove('activo'); }
    })(t0);
  }

  /* ---------- Cabecera y barra de misión ---------- */
  function chipPerfil() {
    var n = nivelDe(E.perfil.xp);
    var pct = Math.round(100 * n.enNivel / n.paraSubir);
    return '<div class="chip-perfil">' +
      '<button class="chip-avatar" data-accion="avatar" aria-label="Cambiar avatar">' + svgAvatar(E.perfil.avatar || 0) + '</button>' +
      '<div class="chip-datos"><span class="chip-nivel">Nivel ' + n.nivel + ' · ' + esc(nombreNivel(n.nivel)) + '</span>' +
      '<span class="xpbar" role="progressbar" aria-label="Experiencia del nivel" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></span>' +
      '<span class="chip-xp"><b>' + E.perfil.xp + '</b> XP</span></div>' +
      '<span class="chip-racha" title="Racha de días estudiando"><span aria-hidden="true">🔥</span> ' + (E.perfil.racha || 0) + '<span class="sr"> días de racha</span></span>' +
      '</div>';
  }

  function pintarBarra() {
    if (vista === 'portada') { barra.hidden = true; barra.innerHTML = ''; return; }
    var p = P();
    var pasos = ETAPAS.map(function (et, i) {
      var estado = i < p.etapaMax || (i === p.etapaMax && et === 'botin' && p.aprobada) ? 'hecho' : (i === p.etapaMax ? 'actual' : 'bloq');
      if (et === vista) estado += ' viendo';
      var puede = i <= p.etapaMax;
      return '<li class="paso ' + estado + '"><button ' + (puede ? 'data-accion="ir" data-etapa="' + et + '"' : 'disabled') +
        (et === vista ? ' aria-current="step"' : '') + '><span class="paso-n">' + (i + 1) + '</span><span class="paso-t">' + NOMBRES_ETAPA[et] + '</span></button></li>';
    }).join('');
    var pct = Math.round(100 * progresoMision());
    barra.hidden = false;
    barra.innerHTML = '<div class="barra-interior"><button class="btn-mapa" data-accion="portada" aria-label="Volver al mapa"><span aria-hidden="true">🗺️</span><span class="solo-ancho"> Mapa</span></button>' +
      '<div class="barra-centro"><span class="barra-titulo">' + esc(M.ramo) + ' · ' + esc(M.titulo) + '</span>' +
      '<ol class="pasos">' + pasos + '</ol>' +
      '<span class="progreso-mision" role="progressbar" aria-label="Avance de la misión" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></span></div>' +
      chipPerfil() + '</div>';
  }

  function progresoMision() {
    var p = E.misiones[M.id];
    if (!p) return 0;
    if (p.aprobada) return 1;
    var sub = 0, et = ETAPAS[p.etapaMax];
    if (et === 'descubre') sub = (p.descubreIdx + 1) / Math.max(1, M.descubre.length) * 0.9;
    if (et === 'experimenta') sub = p.simListo ? 0.9 : 0.3;
    if (et === 'desafio' && p.cola.length) sub = Math.min(0.95, p.pos / p.cola.length);
    return Math.min(1, (p.etapaMax + sub) / ETAPAS.length);
  }

  /* ---------- Navegación ---------- */
  function irA(v) {
    if (simActivo && simActivo.destruir) { simActivo.destruir(); }
    simActivo = null;
    if (v !== 'portada') {
      var p = P();
      var idx = ETAPAS.indexOf(v);
      if (idx > p.etapaMax) { p.etapaMax = idx; }
      p.etapa = v;
      persistir();
      registrarEstudio();
    }
    vista = v;
    render();
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function render() {
    pintarBarra();
    document.body.dataset.vista = vista;
    var html;
    if (!M) html = vistaSinMision();
    else if (vista === 'portada') html = vistaPortada();
    else if (vista === 'gancho') html = vistaGancho();
    else if (vista === 'descubre') html = vistaDescubre();
    else if (vista === 'experimenta') html = vistaExperimenta();
    else if (vista === 'desafio') html = vistaDesafio();
    else html = vistaBotin();
    app.innerHTML = '<div class="vista vista-' + vista + '">' + html + '</div>';
    if (vista === 'experimenta') montarSim();
    if (vista === 'desafio') prepararPregunta();
  }

  function vistaSinMision() {
    return '<section class="papel centro"><h1>Falta el contenido de la misión</h1><p>No se encontró <code>misiones/bio-1-4.js</code>. Revisa que el archivo esté junto a <code>index.html</code>.</p></section>';
  }

  /* ---------- Portada ---------- */
  function vistaPortada() {
    var p = E.misiones[M.id];
    var pct = Math.round(100 * progresoMision());
    var textoBoton = !p ? '¡Comenzar expedición!' : (p.aprobada ? 'Ver mi botín' : 'Continuar expedición');
    var territorios = TERRITORIOS.map(function (t) {
      var activo = t.activo || t.ramo === M.ramo;
      return '<li class="territorio' + (activo ? ' activo' : '') + '"><span class="terr-icono" aria-hidden="true">' + t.icono + '</span>' +
        '<span class="terr-nombre">' + esc(t.ramo) + '</span><span class="terr-estado">' + (activo ? '1 misión' : '🔒 Pronto') + '</span></li>';
    }).join('');
    var insignias = INSIGNIAS.map(function (i) {
      var tiene = E.perfil.insignias.indexOf(i.id) >= 0;
      return '<li class="insignia' + (tiene ? ' ganada' : '') + '" title="' + esc(i.desc) + '"><span class="ins-icono" aria-hidden="true">' + i.icono + '</span>' +
        '<span class="ins-nombre">' + esc(i.nombre) + '</span><span class="sr">' + (tiene ? 'ganada: ' : 'pendiente: ') + esc(i.desc) + '</span></li>';
    }).join('');
    var cartas = E.perfil.cartas.length ? E.perfil.cartas.map(function () { return cartaHTML(M.botin.carta, true); }).join('') :
      '<p class="vacio">Aprueba una misión para ganar tu primera carta coleccionable.</p>';
    var premios = E.padres.premios.length ? '<ul class="premios">' + E.padres.premios.map(function (pr, i) {
      var alcanza = xpDisponible() >= pr.costo;
      return '<li class="premio' + (alcanza ? ' alcanza' : '') + '"><span class="premio-nombre">🎁 ' + esc(pr.nombre) + '</span>' +
        '<span class="premio-costo">' + pr.costo + ' XP</span>' +
        '<button class="btn btn-chico" data-accion="canjear" data-i="' + i + '"' + (alcanza ? '' : ' disabled') + '>' + (alcanza ? 'Canjear' : 'Te faltan ' + (pr.costo - xpDisponible())) + '</button></li>';
    }).join('') + '</ul>' : '<p class="vacio">La tienda está vacía por ahora. Un adulto puede agregar premios desde su panel.</p>';

    return '<header class="portada-cab"><div class="marca"><span class="marca-logo" aria-hidden="true">✦</span><span>Kirki</span></div>' + chipPerfil() + '</header>' +
      '<section class="hero">' + foto('img/mapa.jpg', 'hero-foto', 'Mapa ilustrado de un mundo con siete territorios') +
      '<div class="hero-texto"><p class="sobretitulo">Tu mapa de expediciones · 1° medio</p><h1>Cada ramo es un territorio por explorar</h1>' +
      '<p>Gana XP, sube de nivel y colecciona cartas. Hoy la expedición parte en <b>Biología</b>.</p></div></section>' +
      '<section class="mision-card" aria-labelledby="mision-t">' + foto(M.gancho && M.gancho.img, 'mision-foto') +
      '<div class="mision-cuerpo"><p class="sobretitulo">' + esc(M.ramo) + ' · Misión 1.4</p><h2 id="mision-t">' + esc(M.titulo) + '</h2>' +
      '<p class="mision-gancho">' + esc(M.gancho && M.gancho.pregunta) + '</p>' +
      '<div class="mision-avance"><span class="progreso-mision grande" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></span><span>' + pct + '%</span></div>' +
      '<button class="btn btn-principal" data-accion="entrar">' + textoBoton + ' <span aria-hidden="true">→</span></button></div></section>' +
      '<section class="bloque"><h2>Territorios</h2><ul class="territorios">' + territorios + '</ul></section>' +
      '<div class="dos-col"><section class="bloque"><h2>Insignias <small>' + E.perfil.insignias.length + '/' + INSIGNIAS.length + '</small></h2><ul class="insignias">' + insignias + '</ul></section>' +
      '<section class="bloque"><h2>Colección de cartas</h2><div class="coleccion">' + cartas + '</div></section></div>' +
      '<section class="bloque"><h2>Tienda de premios <small>' + xpDisponible() + ' XP disponibles</small></h2>' + premios + '</section>' +
      '<footer class="pie"><span>Kirki · estudio a tu ritmo</span><button class="enlace-padres" data-accion="padres">🔒 Adultos</button></footer>';
  }

  /* ---------- Gancho ---------- */
  function vistaGancho() {
    otorgar('zarpe');
    return '<section class="gancho">' + foto(M.gancho.img, 'gancho-foto', 'Ilustración de la misión') +
      '<div class="gancho-velo"></div><div class="gancho-texto"><p class="sobretitulo">Misión 1.4 · ' + esc(M.titulo) + '</p>' +
      '<h1 class="gancho-pregunta">' + esc(M.gancho.pregunta) + '</h1><p class="gancho-parrafo">' + esc(M.gancho.texto) + '</p>' +
      '<button class="btn btn-principal" data-accion="etapa" data-etapa="descubre">¡A explorar! <span aria-hidden="true">→</span></button></div></section>';
  }

  /* ---------- Descubre ---------- */
  function vistaDescubre() {
    var p = P();
    var total = M.descubre.length;
    var i = Math.min(p.descubreIdx, total - 1);
    var d = M.descubre[i];
    var media = d.img ? foto(d.img, 'desc-foto', d.titulo) : '<div class="desc-svg">' + (d.svg || '') + '</div>';
    var extraSvg = d.img && d.svg ? '<div class="desc-svg chico">' + d.svg + '</div>' : '';
    var puntos = M.descubre.map(function (_, k) {
      return '<button class="punto' + (k === i ? ' activo' : '') + (k < i ? ' visto' : '') + '" data-accion="pagina" data-i="' + k + '" aria-label="Página ' + (k + 1) + '"' + (k === i ? ' aria-current="page"' : '') + '></button>';
    }).join('');
    var ultima = i === total - 1;
    return '<article class="cuaderno" aria-roledescription="página de cuaderno">' +
      '<div class="cuaderno-media">' + media + '</div>' +
      '<div class="cuaderno-texto"><p class="sobretitulo">Cuaderno de campo · ' + (i + 1) + ' de ' + total + '</p>' +
      '<h1>' + esc(d.titulo) + '</h1><p class="desc-parrafo">' + esc(d.texto) + '</p>' + extraSvg +
      (d.dato ? '<aside class="dato"><b>¿Sabías que…?</b> ' + esc(d.dato) + '</aside>' : '') + '</div></article>' +
      '<nav class="paginador" aria-label="Páginas"><button class="btn btn-sec" data-accion="pagina" data-i="' + (i - 1) + '"' + (i === 0 ? ' disabled' : '') + '>← Anterior</button>' +
      '<div class="puntos">' + puntos + '</div>' +
      (ultima ? '<button class="btn btn-principal" data-accion="etapa" data-etapa="experimenta">Al laboratorio →</button>'
        : '<button class="btn btn-principal" data-accion="pagina" data-i="' + (i + 1) + '">Siguiente →</button>') + '</nav>';
  }

  /* ---------- Experimenta ---------- */
  function vistaExperimenta() {
    var ex = M.experimenta;
    var listo = P().simListo;
    return '<section class="lab"><header class="lab-cab"><p class="sobretitulo">Laboratorio de campo</p><h1>' + esc(ex.titulo) + '</h1>' +
      '<p class="lab-instr">' + esc(ex.instrucciones) + '</p></header>' +
      '<div id="sim" class="sim-contenedor"></div>' +
      '<div class="lab-pie"><p id="lab-estado" class="lab-estado">' + (listo ? '✅ ¡Experimento completado! Ya puedes pasar al desafío.' : 'Completa el experimento para desbloquear el desafío.') + '</p>' +
      '<button id="btn-desafio" class="btn btn-principal" data-accion="etapa" data-etapa="desafio"' + (listo ? '' : ' disabled') + '>Al desafío →</button></div></section>';
  }

  function montarSim() {
    var cont = document.getElementById('sim');
    var fabrica = raiz.SIMS && raiz.SIMS[M.experimenta.sim];
    if (!fabrica) {
      cont.innerHTML = '<p class="vacio">El simulador no está disponible.</p>';
      simListo();
      return;
    }
    simActivo = fabrica(cont, simListo) || null;
  }

  function simListo() {
    var p = P();
    var nuevo = !p.simListo;
    p.simListo = true;
    persistir();
    var b = document.getElementById('btn-desafio');
    if (b) b.disabled = false;
    var est = document.getElementById('lab-estado');
    if (est) est.textContent = '✅ ¡Experimento completado! Ya puedes pasar al desafío.';
    if (nuevo) { otorgar('ojo'); confeti(); }
    pintarBarra();
  }

  /* ---------- Desafío ---------- */
  function vistaDesafio() {
    var p = P();
    var temas = temasDe(M);
    if (!p.ronda) {
      return '<section class="papel desafio-intro"><p class="sobretitulo">Desafío final</p><h1>¿Listo para probar lo que sabes?</h1>' +
        '<ul class="reglas"><li><b>' + temas.length + ' preguntas</b>, una por tema, de a una.</li>' +
        '<li>Acierta al primer intento: <b>+100 XP</b>. Al segundo: <b>+40 XP</b>.</li>' +
        '<li>Si fallas dos veces, verás la explicación y más adelante te llegará otra pregunta del mismo tema.</li>' +
        '<li>Lee con calma: responder en menos de 4 segundos no da XP.</li>' +
        '<li>Aprueba con <b>' + Math.ceil(APROBACION * temas.length) + ' de ' + temas.length + '</b> temas al primer intento (80%) y gana la carta.</li></ul>' +
        '<button class="btn btn-principal" data-accion="comenzar-ronda">¡Comenzar desafío! →</button></section>';
    }
    if (p.terminada) return vistaResultado(p);
    return vistaPregunta(p);
  }

  function vistaResultado(p) {
    var ev = p.ultimaEvaluacion || evaluarRonda(p, M);
    var lista = temasDe(M).map(function (t) {
      var ok = p.resultados[t] === true;
      return '<li class="' + (ok ? 'ok' : 'no') + '"><span aria-hidden="true">' + (ok ? '✔' : '✖') + '</span> ' + esc(t) + '<span class="sr">' + (ok ? ' acertado al primer intento' : ' por reforzar') + '</span></li>';
    }).join('');
    var anillo = '<div class="anillo" style="--pct:' + Math.round(ev.pct * 100) + '"><span><b>' + ev.aciertos + '</b>/' + ev.total + '</span></div>';
    if (ev.aprobada) {
      return '<section class="papel resultado aprobado">' + anillo + '<h1>¡Misión aprobada!</h1><p>Acertaste ' + ev.aciertos + ' de ' + ev.total +
        ' temas al primer intento y ganaste <b>' + p.xpRonda + ' XP</b> en esta ronda.</p><ul class="lista-temas">' + lista + '</ul>' +
        '<button class="btn btn-principal" data-accion="etapa" data-etapa="botin">Abrir el botín 🎁</button></section>';
    }
    var faltan = Math.ceil(APROBACION * ev.total) - ev.aciertos;
    return '<section class="papel resultado">' + anillo + '<h1>¡Buen intento, explorador!</h1><p>Acertaste ' + ev.aciertos + ' de ' + ev.total +
      ' temas al primer intento. Te ' + (faltan === 1 ? 'falta 1 tema' : 'faltan ' + faltan + ' temas') + ' para aprobar. Ganaste <b>' + p.xpRonda + ' XP</b>.</p>' +
      '<ul class="lista-temas">' + lista + '</ul><p class="nota">El reintento usa preguntas nuevas de cada tema.</p>' +
      '<button class="btn btn-principal" data-accion="comenzar-ronda">Reintentar ↻</button></section>';
  }

  function vistaPregunta(p) {
    var a = p.actual;
    var q = buscarPregunta(M, a.id);
    var entrada = p.cola[p.pos];
    if (!a.orden) {
      var n = q.tipo === 'alternativas' ? q.opciones.length : q.tipo === 'ordenar' ? q.items.length : q.tipo === 'unir' ? q.pares.length : 0;
      a.orden = barajar(n, q.tipo === 'ordenar');
      persistir();
    }
    var puntos = p.cola.map(function (e, k) {
      var cls = k < p.pos ? 'hecha' : (k === p.pos ? 'actual' : '');
      return '<span class="qpunto ' + cls + (e.primaria ? '' : ' variante') + '"></span>';
    }).join('');
    var ult = a.ultimo;
    return '<section class="pregunta papel' + (ult && ult.estado === 'pista' ? ' con-pista' : '') + '" data-tipo="' + q.tipo + '">' +
      '<header class="preg-cab"><span class="preg-num">Pregunta ' + (p.pos + 1) + ' de ' + p.cola.length + (p.ronda > 1 ? ' · Ronda ' + p.ronda : '') + '</span>' +
      '<span class="preg-tema">' + esc(entrada.tema) + (entrada.primaria ? '' : ' · <b>variante</b>') + '</span>' +
      '<div class="qpuntos" aria-hidden="true">' + puntos + '</div></header>' +
      '<h1 class="enunciado">' + esc(q.enunciado) + '</h1>' +
      '<div id="respuesta" class="respuesta">' + controlesPregunta(q, a) + '</div>' +
      '<div id="feedback" class="feedback" aria-live="assertive">' + (ult ? feedbackHTML(q, ult) : '') + '</div>' +
      '<div class="preg-pie">' + (a.resuelta ? '<button id="btn-sig" class="btn btn-principal" data-accion="siguiente">' + (p.pos + 1 < p.cola.length ? 'Siguiente →' : 'Ver resultado →') + '</button>'
        : '<button id="btn-comprobar" class="btn btn-principal" data-accion="comprobar" disabled>Comprobar</button>') + '</div></section>';
  }

  function controlesPregunta(q, a) {
    var bloqueada = a.resuelta;
    var ult = a.ultimo;
    if (q.tipo === 'alternativas') {
      return '<div class="opciones" role="radiogroup" aria-label="Alternativas">' + a.orden.map(function (orig, k) {
        var cls = '';
        if (bloqueada && orig === q.correcta) cls = ' correcta';
        if (ult && ult.elegida === orig && !ult.correcta) cls += ' errada';
        var deshab = bloqueada || (ult && ult.elegida === orig && !ult.correcta);
        return '<button class="opcion' + cls + '" role="radio" aria-checked="false" data-accion="opcion" data-i="' + orig + '"' + (deshab ? ' disabled' : '') +
          '><span class="opcion-letra">' + String.fromCharCode(65 + k) + '</span><span>' + esc(q.opciones[orig]) + '</span></button>';
      }).join('') + '</div>';
    }
    if (q.tipo === 'numero') {
      var val = ult && ult.valor != null ? ult.valor : '';
      return '<label class="campo-numero"><span class="sr">Tu respuesta</span><input id="input-num" type="text" inputmode="decimal" autocomplete="off" value="' + esc(bloqueada ? q.respuesta : val) + '"' + (bloqueada ? ' disabled' : '') + ' placeholder="Escribe un número"></label>' +
        (bloqueada && ult && !ult.correcta ? '<p class="correcta-txt">Respuesta correcta: <b>' + esc(q.respuesta) + '</b></p>' : '');
    }
    if (q.tipo === 'ordenar') {
      var ord = bloqueada ? q.items.map(function (_, i) { return i; }) : (respuestaUI && respuestaUI.tipo === 'ordenar' ? respuestaUI.valor : a.orden.slice());
      return '<ol class="ordenar" aria-label="Ordena los elementos">' + ord.map(function (orig, k) {
        return '<li class="orden-item"><span class="orden-n">' + (k + 1) + '</span><span class="orden-txt">' + esc(q.items[orig]) + '</span>' +
          (bloqueada ? '' : '<span class="orden-btns"><button data-accion="subir" data-k="' + k + '"' + (k === 0 ? ' disabled' : '') + ' aria-label="Subir: ' + esc(q.items[orig]) + '">▲</button>' +
            '<button data-accion="bajar" data-k="' + k + '"' + (k === ord.length - 1 ? ' disabled' : '') + ' aria-label="Bajar: ' + esc(q.items[orig]) + '">▼</button></span>') + '</li>';
      }).join('') + '</ol>';
    }
    if (q.tipo === 'unir') {
      var asign = bloqueada ? q.pares.map(function (_, i) { return i; }) : (respuestaUI && respuestaUI.tipo === 'unir' ? respuestaUI.valor : q.pares.map(function () { return null; }));
      var sel = respuestaUI && respuestaUI.sel != null ? respuestaUI.sel : null;
      var izq = q.pares.map(function (par, i) {
        var c = asign[i] != null ? ' unido c' + i : '';
        return '<button class="unir-item izq' + c + (sel === i ? ' sel' : '') + '" data-accion="unir-izq" data-i="' + i + '"' + (bloqueada ? ' disabled' : '') + ' aria-pressed="' + (sel === i) + '">' + esc(par[0]) + '</button>';
      }).join('');
      var der = a.orden.map(function (orig) {
        var dueno = asign.indexOf(orig);
        var c = dueno >= 0 ? ' unido c' + dueno : '';
        return '<button class="unir-item der' + c + '" data-accion="unir-der" data-i="' + orig + '"' + (bloqueada ? ' disabled' : '') + '>' + esc(q.pares[orig][1]) + '</button>';
      }).join('');
      return '<p class="ayuda">Toca un elemento de la izquierda y luego su pareja a la derecha.</p><div class="unir"><div class="unir-col">' + izq + '</div><div class="unir-col">' + der + '</div></div>';
    }
    return '<p>Tipo de pregunta no reconocido.</p>';
  }

  function feedbackHTML(q, o) {
    if (o.estado === 'acierto') {
      return '<div class="fb fb-ok"><span class="xp-pop">+' + o.xp + ' XP</span><b>' + (o.xp === XP_PRIMERO ? '¡Excelente! A la primera.' : '¡Bien! Lo lograste al segundo intento.') + '</b>' +
        (q.explicacion ? '<p>' + esc(q.explicacion) + '</p>' : '') + '</div>';
    }
    if (o.estado === 'adivinacion') {
      return '<div class="fb fb-ojo"><b>Correcta… pero respondiste muy rápido 🤔</b><p>Tómate tu tiempo para leer. Esta no suma XP' +
        (o.encolada ? ' y más adelante te llegará otra pregunta de este tema.' : '.') + '</p>' + (q.explicacion ? '<p>' + esc(q.explicacion) + '</p>' : '') + '</div>';
    }
    if (o.estado === 'pista') {
      return '<div class="fb fb-pista"><b>Casi. Mira esta pista 🔎</b><p>' + esc(q.pista) + '</p><p class="nota">Si aciertas ahora, ganas 40 XP.</p></div>';
    }
    var correcta = '';
    if (q.tipo === 'alternativas') correcta = '<p>Respuesta correcta: <b>' + esc(q.opciones[q.correcta]) + '</b></p>';
    if (q.tipo === 'unir') correcta = '<ul class="pares-ok">' + q.pares.map(function (pr) { return '<li>' + esc(pr[0]) + ' → <b>' + esc(pr[1]) + '</b></li>'; }).join('') + '</ul>';
    return '<div class="fb fb-expl"><b>Esta vez no fue. Así funciona:</b>' + correcta + '<p>' + esc(q.explicacion) + '</p>' +
      (o.encolada ? '<p class="nota">Más adelante te llegará otra pregunta de este tema para que lo domines.</p>' : '') + '</div>';
  }

  function prepararPregunta() {
    var p = P();
    if (!p.ronda || p.terminada || !p.actual) return;
    var clave = p.ronda + '-' + p.pos;
    if (clave !== claveMostrada) { claveMostrada = clave; tMostrada = Date.now(); respuestaUI = null; }
    var q = buscarPregunta(M, p.actual.id);
    if (p.actual.resuelta) { var s = document.getElementById('btn-sig'); if (s) s.focus(); return; }
    if (q.tipo === 'ordenar' && !respuestaUI) respuestaUI = { tipo: 'ordenar', valor: p.actual.orden.slice() };
    if (q.tipo === 'unir' && !respuestaUI) respuestaUI = { tipo: 'unir', valor: q.pares.map(function () { return null; }), sel: null };
    if (q.tipo === 'numero') {
      var inp = document.getElementById('input-num');
      respuestaUI = { tipo: 'numero', valor: inp.value };
      inp.addEventListener('input', function () { respuestaUI.valor = inp.value; actualizarComprobar(); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); comprobar(); } });
      inp.focus();
      inp.select();
    }
    actualizarComprobar();
  }

  function respuestaLista() {
    if (!respuestaUI) return false;
    if (respuestaUI.tipo === 'alternativas') return respuestaUI.valor != null;
    if (respuestaUI.tipo === 'numero') return !isNaN(normalizarNumero(respuestaUI.valor));
    if (respuestaUI.tipo === 'ordenar') return true;
    if (respuestaUI.tipo === 'unir') return respuestaUI.valor.every(function (v) { return v != null; });
    return false;
  }
  function actualizarComprobar() {
    var b = document.getElementById('btn-comprobar');
    if (b) b.disabled = !respuestaLista();
  }

  function repintarRespuesta() {
    var p = P();
    var cont = document.getElementById('respuesta');
    cont.innerHTML = controlesPregunta(buscarPregunta(M, p.actual.id), p.actual);
    actualizarComprobar();
  }

  function comprobar() {
    if (!respuestaLista()) return;
    var p = P();
    var q = buscarPregunta(M, p.actual.id);
    var ms = Date.now() - tMostrada;
    var correcta = evaluarRespuesta(q, respuestaUI.valor);
    var r = responder(p, M, correcta, ms, Date.now());
    if (!r.out) return;
    if (q.tipo === 'alternativas') r.out.elegida = respuestaUI.valor;
    if (q.tipo === 'numero') r.out.valor = respuestaUI.valor;
    r.prog.actual.ultimo = r.out;
    E.perfil.xp += r.out.xp;
    if (r.out.resuelta) {
      E.perfil.seguidas = r.out.dominada ? (E.perfil.seguidas || 0) + 1 : 0;
      if (E.perfil.seguidas >= 3) otorgar('certero');
    }
    fijarP(r.prog);
    if (r.out.estado === 'pista' && q.tipo === 'alternativas') respuestaUI = { tipo: 'alternativas', valor: null };
    render();
    var tarjeta = app.querySelector('.pregunta');
    if (r.out.estado === 'acierto') { if (tarjeta) tarjeta.classList.add('celebra'); if (r.out.xp === XP_PRIMERO) confeti(); }
    else if (!r.out.correcta && tarjeta) tarjeta.classList.add('sacude');
    if (r.out.estado === 'pista') {
      var b = document.getElementById('btn-comprobar');
      if (b && q.tipo !== 'numero') b.focus();
    }
  }

  function siguiente() {
    var p = avanzar(P(), M);
    if (p.terminada && p.aprobada && !P().aprobada) {
      if (E.perfil.cartas.indexOf(M.id) < 0) E.perfil.cartas.push(M.id);
      fijarP(p);
      otorgar('darwin');
      confeti();
    } else fijarP(p);
    respuestaUI = null;
    render();
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function comenzarRonda() {
    fijarP(nuevaRonda(P(), M));
    claveMostrada = '';
    render();
  }

  /* ---------- Botín ---------- */
  function cartaHTML(c, mini) {
    return '<figure class="carta' + (mini ? ' mini' : '') + ' rareza-' + esc(String(c.rareza || '').toLowerCase().replace(/\s+/g, '-')) + '">' +
      '<div class="carta-brillo" aria-hidden="true"></div>' + foto(c.img, 'carta-foto', c.nombre) +
      '<figcaption><span class="carta-rareza">★ ' + esc(c.rareza) + '</span><b class="carta-nombre">' + esc(c.nombre) + '</b>' + (mini ? '' : '<span class="carta-texto">' + esc(c.texto) + '</span>') + '</figcaption></figure>';
  }

  function vistaBotin() {
    var p = P();
    var b = M.botin;
    if (!p.aprobada) {
      return '<section class="papel centro"><h1>El botín está cerrado 🔒</h1><p>Aprueba el desafío para abrirlo.</p><button class="btn btn-principal" data-accion="ir" data-etapa="desafio">Ir al desafío</button></section>';
    }
    var tarjetas = b.tarjetas.map(function (t, i) {
      return '<li><button class="flash" data-accion="voltear" aria-pressed="false" aria-label="Tarjeta ' + (i + 1) + ', toca para voltear"><span class="flash-in"><span class="flash-cara frente">' + esc(t.frente) + '</span><span class="flash-cara dorso">' + esc(t.dorso) + '</span></span></button></li>';
    }).join('');
    return '<section class="botin"><header class="botin-cab"><p class="sobretitulo">Botín de la expedición</p><h1>¡Ganaste una carta nueva!</h1></header>' +
      '<div class="botin-carta">' + cartaHTML(b.carta, false) + '</div>' +
      '<section class="papel"><h2>5 ideas para llevarte</h2><ol class="ideas">' + b.resumen.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol></section>' +
      '<section class="bloque"><h2>Tarjetas de repaso</h2><p class="ayuda">Toca cada tarjeta para ver la respuesta.</p><ul class="flashes">' + tarjetas + '</ul></section>' +
      '<div class="centro"><button class="btn btn-principal" data-accion="portada">Volver al mapa 🗺️</button></div></section>';
  }

  /* ---------- Modales: avatar y panel de padres ---------- */
  function abrirModal(html) {
    modal.innerHTML = html;
    if (!modal.open) modal.showModal();
    var f = modal.querySelector('[autofocus], input, button.btn-principal');
    if (f) f.focus();
  }
  function cerrarModal() { if (modal.open) modal.close(); modal.innerHTML = ''; }

  function modalAvatar(primeraVez) {
    var actual = E.perfil.avatar;
    abrirModal('<div class="modal-caja"><h2 id="modal-titulo">' + (primeraVez ? '¡Bienvenido a Kirki! Elige tu explorador' : 'Elige tu explorador') + '</h2>' +
      '<div class="avatares">' + AVATARES.map(function (a, i) {
        return '<button class="avatar-op' + (actual === i ? ' elegido' : '') + '" data-accion="elegir-avatar" data-i="' + i + '" aria-pressed="' + (actual === i) + '">' + svgAvatar(i) + '<span>' + esc(a.nombre) + '</span></button>';
      }).join('') + '</div>' + (primeraVez ? '' : '<div class="modal-acciones"><button class="btn btn-sec" data-accion="cerrar">Cerrar</button></div>') + '</div>');
  }

  var padresAbierto = false;
  function modalPadres() {
    padresAbierto = false;
    if (!E.padres.pin) {
      abrirModal('<form class="modal-caja" data-form="crear-pin"><h2 id="modal-titulo">Panel de adultos</h2><p>Crea un PIN de 4 dígitos para proteger este panel.</p>' +
        '<label>PIN nuevo<input name="a" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off" type="password"></label>' +
        '<label>Repite el PIN<input name="b" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off" type="password"></label>' +
        '<p class="error" id="pin-error" role="alert"></p><div class="modal-acciones"><button type="button" class="btn btn-sec" data-accion="cerrar">Cancelar</button><button class="btn btn-principal">Crear PIN</button></div></form>');
    } else {
      abrirModal('<form class="modal-caja" data-form="entrar-pin"><h2 id="modal-titulo">Panel de adultos</h2>' +
        '<label>Ingresa el PIN<input name="a" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off" type="password"></label>' +
        '<p class="error" id="pin-error" role="alert"></p><div class="modal-acciones"><button type="button" class="btn btn-sec" data-accion="cerrar">Cancelar</button><button class="btn btn-principal">Entrar</button></div></form>');
    }
  }

  function panelPadres() {
    padresAbierto = true;
    var p = E.misiones[M.id] || progresoVacio();
    var filas = estadisticasPorTema(p, M).map(function (s) {
      return '<tr><th scope="row">' + esc(s.tema) + '</th><td>' + s.aciertosPrimero + '</td><td>' + s.errores + '</td><td>' + (s.preguntas ? fmtTiempo(s.tiempoMedioMs) : '—') + '</td><td>' + (s.alertas ? '⚠️ ' + s.alertas : '0') + '</td></tr>';
    }).join('');
    var premios = E.padres.premios.map(function (pr, i) {
      return '<li class="premio-edit"><input aria-label="Nombre del premio ' + (i + 1) + '" data-premio="nombre" value="' + esc(pr.nombre) + '" maxlength="40">' +
        '<input aria-label="Costo en XP del premio ' + (i + 1) + '" data-premio="costo" type="number" min="0" step="10" value="' + pr.costo + '">' +
        '<button type="button" class="btn btn-chico btn-sec" data-accion="quitar-premio" data-i="' + i + '" aria-label="Quitar premio ' + (i + 1) + '">✕</button></li>';
    }).join('');
    var canjes = (E.perfil.canjes || []).map(function (c) { return '<li>' + esc(c.nombre) + ' · ' + c.costo + ' XP · ' + fmtFecha(c.fecha) + '</li>'; }).join('');
    var dias = E.perfil.dias.slice().sort().map(fmtFecha).join(', ') || '—';
    var ev = p.ronda ? (p.aprobada ? 'Aprobada ✔' : 'En curso (ronda ' + p.ronda + ')') : (E.misiones[M.id] ? 'Sin desafío aún' : 'Sin comenzar');
    abrirModal('<div class="modal-caja ancho"><h2 id="modal-titulo">Panel de adultos · ' + esc(M.titulo) + '</h2>' +
      '<div class="resumen-padres"><div><span>Tiempo total</span><b>' + fmtTiempo(E.perfil.tiempoMs || 0) + '</b></div><div><span>XP</span><b>' + E.perfil.xp + '</b></div>' +
      '<div><span>Racha</span><b>' + (E.perfil.racha || 0) + ' días</b></div><div><span>Misión</span><b>' + ev + '</b></div></div>' +
      '<p><b>Fechas de estudio:</b> ' + dias + '</p>' +
      '<div class="tabla-scroll"><table class="tabla"><caption>Desempeño por tema (historial completo)</caption><thead><tr><th scope="col">Tema</th><th scope="col">Aciertos 1er intento</th><th scope="col">Errores</th><th scope="col">Tiempo medio</th><th scope="col">Alertas de adivinación</th></tr></thead><tbody>' + filas + '</tbody></table></div>' +
      '<h3>Premios de la tienda</h3><ul class="premios-edit">' + premios + '</ul>' +
      '<div class="fila-botones"><button type="button" class="btn btn-sec btn-chico" data-accion="agregar-premio">+ Agregar premio</button><button type="button" class="btn btn-principal btn-chico" data-accion="guardar-premios">Guardar premios</button></div>' +
      (canjes ? '<h3>Premios canjeados</h3><ul class="canjes">' + canjes + '</ul>' : '') +
      '<h3>Zona de cuidado</h3><p class="nota">Reiniciar vuelve la misión al inicio. El historial de respuestas se conserva para este panel.</p>' +
      '<button type="button" class="btn btn-peligro btn-chico" data-accion="reiniciar">Reiniciar misión</button>' +
      '<div class="modal-acciones"><button class="btn btn-principal" data-accion="cerrar">Cerrar</button></div></div>');
  }

  function leerPremios() {
    var lista = [];
    modal.querySelectorAll('.premio-edit').forEach(function (li) {
      var nombre = li.querySelector('[data-premio="nombre"]').value.trim();
      var costo = Math.max(0, Math.round(Number(li.querySelector('[data-premio="costo"]').value) || 0));
      lista.push({ nombre: nombre, costo: costo });
    });
    return lista;
  }

  var reinicioPendiente = 0;
  modal.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var err = modal.querySelector('#pin-error');
    var a = f.elements.a.value;
    if (!/^\d{4}$/.test(a)) { err.textContent = 'El PIN debe tener exactamente 4 dígitos.'; return; }
    if (f.dataset.form === 'crear-pin') {
      if (a !== f.elements.b.value) { err.textContent = 'Los PIN no coinciden.'; return; }
      E.padres.pin = hashPin(a); persistir(); panelPadres();
    } else if (hashPin(a) === E.padres.pin) {
      panelPadres();
    } else {
      err.textContent = 'PIN incorrecto.'; f.elements.a.value = ''; f.elements.a.focus();
      f.classList.remove('sacude'); void f.offsetWidth; f.classList.add('sacude');
    }
  });
  modal.addEventListener('close', function () { padresAbierto = false; reinicioPendiente = 0; });

  /* ---------- Acciones ---------- */
  var ACCIONES = {
    portada: function () { irA('portada'); },
    entrar: function () {
      var p = P();
      persistir();
      irA(p.aprobada ? 'botin' : p.etapa || 'gancho');
    },
    ir: function (el) { irA(el.dataset.etapa); },
    etapa: function (el) {
      if (el.dataset.etapa === 'experimenta') otorgar('cuaderno');
      irA(el.dataset.etapa);
    },
    pagina: function (el) {
      var i = Number(el.dataset.i);
      if (i < 0 || i >= M.descubre.length) return;
      P().descubreIdx = i; persistir(); render();
      var sig = app.querySelector('.paginador .btn-principal');
      if (sig) sig.focus();
    },
    'comenzar-ronda': comenzarRonda,
    opcion: function (el) {
      respuestaUI = { tipo: 'alternativas', valor: Number(el.dataset.i) };
      app.querySelectorAll('.opcion').forEach(function (b) {
        var on = b === el; b.classList.toggle('elegida', on); b.setAttribute('aria-checked', on);
      });
      actualizarComprobar();
    },
    comprobar: comprobar,
    siguiente: siguiente,
    subir: function (el) { moverOrden(Number(el.dataset.k), -1); },
    bajar: function (el) { moverOrden(Number(el.dataset.k), 1); },
    'unir-izq': function (el) {
      var i = Number(el.dataset.i);
      if (respuestaUI.valor[i] != null) { respuestaUI.valor[i] = null; respuestaUI.sel = i; }
      else respuestaUI.sel = respuestaUI.sel === i ? null : i;
      repintarRespuesta();
      enfocar('.unir-item.izq[data-i="' + i + '"]');
    },
    'unir-der': function (el) {
      var orig = Number(el.dataset.i);
      var dueno = respuestaUI.valor.indexOf(orig);
      if (respuestaUI.sel == null) {
        if (dueno >= 0) respuestaUI.valor[dueno] = null;
        else { var libre = respuestaUI.valor.indexOf(null); if (libre >= 0) respuestaUI.valor[libre] = orig; }
      } else {
        if (dueno >= 0) respuestaUI.valor[dueno] = null;
        respuestaUI.valor[respuestaUI.sel] = orig;
        respuestaUI.sel = null;
      }
      repintarRespuesta();
      enfocar('.unir-item.der[data-i="' + orig + '"]');
    },
    voltear: function (el) { el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true'); },
    avatar: function () { modalAvatar(false); },
    'elegir-avatar': function (el) {
      E.perfil.avatar = Number(el.dataset.i); persistir(); cerrarModal(); render();
    },
    cerrar: cerrarModal,
    padres: modalPadres,
    canjear: function (el) {
      var pr = E.padres.premios[Number(el.dataset.i)];
      if (!pr || xpDisponible() < pr.costo) return;
      E.perfil.xpGastado = (E.perfil.xpGastado || 0) + pr.costo;
      E.perfil.canjes.push({ nombre: pr.nombre, costo: pr.costo, fecha: hoyISO() });
      persistir(); render(); confeti();
      toast('<span class="toast-icono">🎁</span><span><b>¡Canjeado!</b> ' + esc(pr.nombre) + '. Muéstraselo a un adulto.</span>', 'oro');
    },
    'agregar-premio': function () {
      E.padres.premios = leerPremios(); E.padres.premios.push({ nombre: '', costo: 500 }); panelPadres();
      var ins = modal.querySelectorAll('[data-premio="nombre"]'); if (ins.length) ins[ins.length - 1].focus();
    },
    'quitar-premio': function (el) {
      var l = leerPremios(); l.splice(Number(el.dataset.i), 1); E.padres.premios = l; persistir(); panelPadres();
    },
    'guardar-premios': function () {
      E.padres.premios = leerPremios().filter(function (x) { return x.nombre; });
      persistir(); panelPadres(); toast('<span class="toast-icono">✔</span><span>Premios guardados</span>');
      if (vista === 'portada') render();
    },
    reiniciar: function (el) {
      if (!padresAbierto) return;
      if (Date.now() - reinicioPendiente > 5000) {
        reinicioPendiente = Date.now();
        el.textContent = '¿Seguro? Toca otra vez para confirmar';
        el.classList.add('confirmar');
        return;
      }
      var viejo = E.misiones[M.id];
      var nuevo = progresoVacio();
      if (viejo) { nuevo.historial = viejo.historial; nuevo.usos = viejo.usos; }
      E.misiones[M.id] = nuevo;
      persistir(); reinicioPendiente = 0; cerrarModal(); irA('portada');
      toast('<span class="toast-icono">↺</span><span>Misión reiniciada</span>');
    }
  };

  function enfocar(sel) { var e = app.querySelector(sel); if (e) e.focus(); }

  function moverOrden(k, d) {
    var v = respuestaUI.valor, j = k + d;
    if (j < 0 || j >= v.length) return;
    var t = v[k]; v[k] = v[j]; v[j] = t;
    repintarRespuesta();
    var btn = app.querySelector('[data-accion="' + (d < 0 ? 'subir' : 'bajar') + '"][data-k="' + j + '"]') || app.querySelector('[data-k="' + j + '"]');
    if (btn) btn.focus();
    var items = app.querySelectorAll('.orden-item');
    if (items[j] && !reducido) { items[j].classList.add('movido'); }
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-accion]');
    if (!el || el.disabled) return;
    var fn = ACCIONES[el.dataset.accion];
    if (fn) { e.preventDefault(); fn(el); }
  });

  document.addEventListener('keydown', function (e) {
    if (modal.open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (vista === 'descubre' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      var i = P().descubreIdx;
      if (e.key === 'ArrowRight' && i < M.descubre.length - 1) ACCIONES.pagina({ dataset: { i: i + 1 } });
      if (e.key === 'ArrowLeft' && i > 0) ACCIONES.pagina({ dataset: { i: i - 1 } });
    }
    if (vista === 'desafio' && (!respuestaUI || respuestaUI.tipo === 'alternativas')) {
      var n = '1234567'.indexOf(e.key);
      var ops = app.querySelectorAll('.opcion');
      if (n >= 0 && ops[n] && !ops[n].disabled) { ACCIONES.opcion(ops[n]); ops[n].focus(); }
    }
  });

  setInterval(function () {
    if (document.visibilityState === 'visible' && vista !== 'portada' && M) {
      E.perfil.tiempoMs = (E.perfil.tiempoMs || 0) + 10000;
      persistir();
    }
  }, 10000);

  render();
  if (M && E.perfil.avatar == null) modalAvatar(true);
})(typeof window !== 'undefined' ? window : globalThis);
