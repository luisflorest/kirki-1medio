/* Kirki · simulador de selección natural con polillas (window.SIMS.polillas) */
(function (raiz) {
  'use strict';

  var N = 40, DURACION_S = 30, MUTACION = 0.02, MIN_SOBREV = 4, GEN_META = 5;
  var LUM_CLARA = 0.82, LUM_OSCURA = 0.17;
  var CORTEZA_LIMPIA = [204, 197, 175], CORTEZA_SUCIA = [50, 44, 39];
  var COLOR_CLARA = '#ebe5d1', MOTA_CLARA = '#7a7263', COLOR_OSCURA = '#29241f', MOTA_OSCURA = '#5a524a';
  var FRASES = ['¡Ñam!', '¡Te pillé!', '¡Crunch!', '¡Rica!', '¡Una menos!'];

  function mezclar(a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a == null ? 1 : a) + ')'; }
  function colorCorteza(cont) { return mezclar(CORTEZA_LIMPIA, CORTEZA_SUCIA, cont / 100); }
  function lumCorteza(cont) { return 0.78 - 0.6 * cont / 100; }
  function esLimpio(cont) { return cont < 50; }
  function nombreAmbiente(cont) {
    if (cont < 34) return 'Bosque limpio, lleno de líquenes';
    if (cont < 50) return 'Bosque con un poco de hollín';
    if (cont < 67) return 'Bosque con bastante hollín';
    return 'Bosque cubierto de hollín (contaminado)';
  }
  function suave(k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function semilla(s) { return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }

  function geometria() {
    var r = semilla(1835), g = { bandas: [], grietas: [], liquenes: [], motas: [] }, i, j;
    for (i = 0; i < 14; i++) g.bandas.push({ x: r(), w: 0.02 + r() * 0.08, a: 0.05 + r() * 0.1, luz: r() > 0.5 });
    for (i = 0; i < 30; i++) {
      var x = r(), y = -0.05, pts = [];
      while (y < 1.05) { pts.push([x, y]); x += (r() - 0.5) * 0.025; y += 0.03 + r() * 0.05; }
      g.grietas.push({ pts: pts, w: 1 + r() * 3.2 });
    }
    for (i = 0; i < 46; i++) {
      var cx = r(), cy = r(), puntos = [];
      for (j = 0; j < 4 + Math.floor(r() * 6); j++) puntos.push([cx + (r() - 0.5) * 0.06, cy + (r() - 0.5) * 0.08, 0.008 + r() * 0.02]);
      g.liquenes.push({ puntos: puntos, a: 0.35 + r() * 0.45, verde: r() > 0.5 });
    }
    for (i = 0; i < 700; i++) g.motas.push({ x: r(), y: r(), s: 1 + r() * 2.5, a: 0.3 + r() * 0.6 });
    return g;
  }

  raiz.SIMS = raiz.SIMS || {};
  raiz.SIMS.polillas = function (cont, onListo) {
    var reducido = raiz.matchMedia && raiz.matchMedia('(prefers-reduced-motion: reduce)').matches;
    cont.innerHTML =
      '<div class="sim">' +
      '<div class="sim-hud" aria-live="off"><span class="sim-gen">Generación <b data-s="gen">1</b></span>' +
      '<span class="sim-cuenta"><span class="ficha clara"></span><b data-s="claras">0</b> claras</span>' +
      '<span class="sim-cuenta"><span class="ficha oscura"></span><b data-s="oscuras">0</b> oscuras</span>' +
      '<span class="sim-reloj" data-s="reloj" hidden>⏱ <b>30</b> s</span><span class="sim-atrapadas" data-s="atrapadas" hidden>🐦 <b>0</b></span></div>' +
      '<div class="sim-lienzo"><canvas role="img" aria-label="Tronco de árbol con polillas claras y oscuras posadas"></canvas>' +
      '<div class="sim-inicio" data-s="inicio"><p><b>Tú eres el pájaro 🐦</b></p><p>Pulsa <b>Cazar</b> y atrapa todas las polillas que veas en 30 segundos. ¿Cuáles cuesta más encontrar?</p></div>' +
      '<div class="sim-aviso" data-s="aviso" hidden></div></div>' +
      '<div class="sim-controles">' +
      '<label class="sim-ambiente"><span class="sim-amb-et">🌳 Limpio</span><input type="range" min="0" max="100" value="12" data-s="cont" aria-label="Contaminación del bosque" aria-describedby="sim-amb-nombre"><span class="sim-amb-et">🏭 Hollín</span></label>' +
      '<p id="sim-amb-nombre" class="sim-amb-nombre" data-s="ambnombre"></p>' +
      '<div class="sim-botones"><button class="btn btn-principal" data-s="cazar">🐦 Cazar 30 s</button>' +
      '<button class="btn btn-sec" data-s="terminar" hidden>Terminar caza</button>' +
      '<button class="btn btn-sec" data-s="correr1">⏩ Dejar correr 1 generación</button>' +
      '<button class="btn btn-sec" data-s="correr5">⏩⏩ 5 generaciones</button>' +
      '<button class="btn btn-sec btn-icono" data-s="reiniciar" aria-label="Reiniciar población" title="Reiniciar población">↺</button></div></div>' +
      '<div class="sim-abajo"><figure class="sim-grafico"><figcaption>Población por generación</figcaption><div data-s="grafico"></div>' +
      '<p class="sim-leyenda"><span><span class="ficha clara"></span> claras</span><span><span class="ficha oscura"></span> oscuras</span><span><span class="ficha tronco"></span> color del tronco</span></p></figure>' +
      '<div class="sim-metas"><h3>Tu misión en el laboratorio</h3><ul>' +
      '<li data-s="meta-gen"><span class="meta-check" aria-hidden="true"></span><span>Observa ' + GEN_META + ' generaciones <b data-s="metagen">(0/' + GEN_META + ')</b></span></li>' +
      '<li data-s="meta-limpio"><span class="meta-check" aria-hidden="true"></span><span>Prueba un bosque limpio 🌳</span></li>' +
      '<li data-s="meta-sucio"><span class="meta-check" aria-hidden="true"></span><span>Prueba un bosque contaminado 🏭</span></li></ul>' +
      '<p class="sim-tip">Tip: caza o deja correr unas generaciones con el bosque limpio, luego mueve el deslizador al hollín y mira qué pasa con los colores.</p></div></div>' +
      '<p class="sr" aria-live="polite" data-s="vivo"></p></div>';

    function q(s) { return cont.querySelector('[data-s="' + s + '"]'); }
    var canvas = cont.querySelector('canvas'), ctx = canvas.getContext('2d');
    var lienzo = cont.querySelector('.sim-lienzo');
    var corteza = document.createElement('canvas');
    var geo = geometria();
    var W = 0, H = 0, dpr = 1, tam = 12;
    var contaminacion = 12;
    var gen = 1, historia = [], polillas = [], efectos = [];
    var modo = 'espera', finCaza = 0, ultimoReloj = -1, atrapadas = { c: 0, o: 0 }, inicio = { c: 0, o: 0 };
    var listo = false, raf = 0, timers = [], puntero = null, proxVuelo = 0, avisoTimer = 0, destruido = false;

    function posLibre() {
      var mejor = null;
      for (var t = 0; t < 12; t++) {
        var c = { x: 0.04 + Math.random() * 0.92, y: 0.08 + Math.random() * 0.84 };
        var ok = polillas.every(function (p) { return !p.viva || Math.abs(p.x - c.x) > 0.045 || Math.abs(p.y - c.y) > 0.07; });
        mejor = c;
        if (ok) break;
      }
      return mejor;
    }
    function nuevaPolilla(oscura, ahora) {
      var pos = posLibre();
      return { x: pos.x, y: pos.y, oscura: oscura, viva: true, ang: (Math.random() - 0.5) * 0.9, fase: Math.random() * 6.28, nace: ahora, vuelo: null };
    }
    function poblar(colores) {
      var ahora = performance.now();
      polillas = [];
      colores.forEach(function (o) { polillas.push(nuevaPolilla(o, ahora + Math.random() * 400)); });
      var vivas = contar();
      inicio = { c: vivas.c, o: vivas.o };
    }
    function contar() {
      var r = { c: 0, o: 0 };
      polillas.forEach(function (p) { if (p.viva) { if (p.oscura) r.o++; else r.c++; } });
      return r;
    }
    function poblacionInicial() {
      var cols = [];
      for (var i = 0; i < N; i++) cols.push(i < 6);
      poblar(cols);
    }

    /* ---------- Dibujo ---------- */
    function medir() {
      var ancho = lienzo.clientWidth || 600;
      W = ancho;
      H = Math.round(Math.max(240, Math.min(440, ancho * 0.56)));
      dpr = Math.min(2, raiz.devicePixelRatio || 1);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.height = H + 'px';
      tam = Math.max(9, Math.min(16, W / 46));
      pintarCorteza();
    }

    function pintarCorteza() {
      corteza.width = W * dpr; corteza.height = H * dpr;
      var c = corteza.getContext('2d');
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var t = contaminacion / 100, base = colorCorteza(contaminacion);
      var oscuro = mezclar(base, [10, 8, 6], 0.55), claro = mezclar(base, [255, 250, 235], 0.35);
      c.fillStyle = rgba(base); c.fillRect(0, 0, W, H);
      geo.bandas.forEach(function (b) { c.fillStyle = rgba(b.luz ? claro : oscuro, b.a); c.fillRect(b.x * W, 0, b.w * W, H); });
      c.lineCap = 'round'; c.lineJoin = 'round';
      geo.grietas.forEach(function (g) {
        [[oscuro, 0.6, 0], [claro, 0.25, 1.6]].forEach(function (capa) {
          c.strokeStyle = rgba(capa[0], capa[1]); c.lineWidth = capa[2] ? 1 : g.w;
          c.beginPath();
          g.pts.forEach(function (pt, i) { var x = pt[0] * W + capa[2], y = pt[1] * H; if (i) c.lineTo(x, y); else c.moveTo(x, y); });
          c.stroke();
        });
      });
      var aL = Math.max(0, 1 - t * 1.7);
      if (aL > 0) geo.liquenes.forEach(function (l) {
        c.fillStyle = l.verde ? 'rgba(205,218,182,' + (l.a * aL) + ')' : 'rgba(228,226,210,' + (l.a * aL) + ')';
        l.puntos.forEach(function (p) { c.beginPath(); c.arc(p[0] * W, p[1] * H, p[2] * W, 0, 6.283); c.fill(); });
      });
      geo.motas.forEach(function (m, i) {
        c.fillStyle = i % 3 ? 'rgba(12,10,8,' + (m.a * (0.15 + t * 0.85)) + ')' : 'rgba(255,250,235,' + (m.a * 0.25 * (1 - t)) + ')';
        c.fillRect(m.x * W, m.y * H, m.s, m.s);
      });
      var vin = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
      vin.addColorStop(0, 'rgba(0,0,0,0)'); vin.addColorStop(1, 'rgba(0,0,0,0.38)');
      c.fillStyle = vin; c.fillRect(0, 0, W, H);
    }

    function dibujarPolilla(p, ahora) {
      var x = p.x * W, y = p.y * H, abre = 1, esc = 1, ang = p.ang;
      if (p.vuelo) {
        var k = Math.min(1, (ahora - p.vuelo.t0) / p.vuelo.dur), e = suave(k);
        x = (p.vuelo.x0 + (p.x - p.vuelo.x0) * e) * W;
        y = (p.vuelo.y0 + (p.y - p.vuelo.y0) * e) * H - Math.sin(k * Math.PI) * H * 0.12;
        abre = 0.35 + 0.65 * Math.abs(Math.sin(ahora / 45));
        esc = 1 + Math.sin(k * Math.PI) * 0.35;
        if (k >= 1) p.vuelo = null;
      } else if (!reducido) {
        abre = 1 - 0.12 * Math.max(0, Math.sin(ahora / 900 + p.fase * 3)) ;
      }
      if (p.nace > ahora) return;
      if (!reducido && ahora - p.nace < 500) esc *= Math.max(0.01, (ahora - p.nace) / 500);
      var s = tam * esc;
      ctx.save();
      ctx.translate(x, y); ctx.rotate(ang);
      ctx.fillStyle = p.oscura ? COLOR_OSCURA : COLOR_CLARA;
      [-1, 1].forEach(function (lado) {
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.35);
        ctx.quadraticCurveTo(lado * s * 1.25 * abre, -s * 0.45, lado * s * 1.0 * abre, s * 0.55);
        ctx.quadraticCurveTo(lado * s * 0.45 * abre, s * 0.75, 0, s * 0.35);
        ctx.closePath(); ctx.fill();
      });
      ctx.fillStyle = p.oscura ? MOTA_OSCURA : MOTA_CLARA;
      [[-0.55, 0], [0.55, 0], [-0.7, 0.3], [0.7, 0.3], [-0.35, -0.15], [0.35, -0.15]].forEach(function (m) {
        ctx.beginPath(); ctx.arc(m[0] * s * abre, m[1] * s, s * 0.09, 0, 6.283); ctx.fill();
      });
      ctx.fillStyle = p.oscura ? '#1a1612' : '#5c5345';
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.16, s * 0.5, 0, 0, 6.283); ctx.fill();
      ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = Math.max(0.7, s * 0.07);
      ctx.beginPath(); ctx.moveTo(0, -s * 0.45); ctx.lineTo(-s * 0.35, -s * 0.85); ctx.moveTo(0, -s * 0.45); ctx.lineTo(s * 0.35, -s * 0.85); ctx.stroke();
      ctx.restore();
    }

    function dibujarEfectos(ahora) {
      efectos = efectos.filter(function (f) { return ahora - f.t0 < f.dur; });
      efectos.forEach(function (f) {
        var k = (ahora - f.t0) / f.dur;
        if (f.tipo === 'plumas') {
          f.partes.forEach(function (pt) {
            ctx.save();
            ctx.globalAlpha = 1 - k;
            ctx.translate(f.x + pt.vx * k * 40, f.y + pt.vy * k * 40 + k * k * 30);
            ctx.rotate(pt.r + k * 4);
            ctx.fillStyle = f.col;
            ctx.fillRect(-pt.s / 2, -pt.s / 4, pt.s, pt.s / 2);
            ctx.restore();
          });
          ctx.save(); ctx.globalAlpha = (1 - k) * 0.8; ctx.strokeStyle = '#e8a33d'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(f.x, f.y, tam * (0.8 + k * 2.2), 0, 6.283); ctx.stroke(); ctx.restore();
        } else if (f.tipo === 'texto') {
          ctx.save(); ctx.globalAlpha = 1 - k * k;
          ctx.font = '800 ' + Math.round(14 + tam * 0.6) + 'px "Segoe UI", system-ui, sans-serif';
          ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(18,55,42,.9)'; ctx.fillStyle = '#ffd37a';
          var ty = f.y - tam * 1.6 - k * 34;
          ctx.strokeText(f.txt, f.x, ty); ctx.fillText(f.txt, f.x, ty); ctx.restore();
        } else if (f.tipo === 'fallo') {
          ctx.save(); ctx.globalAlpha = (1 - k) * 0.7; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.arc(f.x, f.y, 6 + k * 16, 0, 6.283); ctx.stroke(); ctx.restore();
        }
      });
    }

    function dibujarPuntero() {
      if (modo !== 'caza' || !puntero) return;
      ctx.save();
      ctx.strokeStyle = 'rgba(255,211,122,.95)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(puntero.x, puntero.y, tam * 1.5, 0, 6.283); ctx.stroke();
      ctx.font = Math.round(tam * 1.8) + 'px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
      ctx.fillText('🐦', puntero.x + tam * 1.1, puntero.y - tam * 1.1);
      ctx.restore();
    }

    function cuadro(ahora) {
      if (destruido) return;
      raf = requestAnimationFrame(cuadro);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.drawImage(corteza, 0, 0, W, H);
      if (!reducido && modo !== 'auto' && ahora > proxVuelo) {
        var quietas = polillas.filter(function (p) { return p.viva && !p.vuelo && p.nace < ahora; });
        if (quietas.length) {
          var p = quietas[Math.floor(Math.random() * quietas.length)], dest = posLibre();
          p.vuelo = { x0: p.x, y0: p.y, t0: ahora, dur: 900 };
          p.x = dest.x; p.y = dest.y; p.ang = (Math.random() - 0.5) * 0.9;
        }
        proxVuelo = ahora + 1800 + Math.random() * 2600;
      }
      polillas.forEach(function (p) { if (p.viva) dibujarPolilla(p, ahora); });
      dibujarEfectos(ahora);
      dibujarPuntero();
      if (modo === 'caza') {
        var resta = Math.max(0, Math.ceil((finCaza - Date.now()) / 1000));
        if (resta !== ultimoReloj) {
          ultimoReloj = resta;
          var reloj = q('reloj');
          reloj.querySelector('b').textContent = resta;
          reloj.classList.toggle('urgente', resta <= 5);
        }
        if (Date.now() >= finCaza) terminarCaza();
      }
    }

    /* ---------- Juego ---------- */
    function posicionPx(p, ahora) {
      if (p.vuelo) {
        var k = Math.min(1, (ahora - p.vuelo.t0) / p.vuelo.dur), e = suave(k);
        return { x: (p.vuelo.x0 + (p.x - p.vuelo.x0) * e) * W, y: (p.vuelo.y0 + (p.y - p.vuelo.y0) * e) * H - Math.sin(k * Math.PI) * H * 0.12 };
      }
      return { x: p.x * W, y: p.y * H };
    }

    function comer(p, manual) {
      var ahora = performance.now(), pos = posicionPx(p, ahora);
      p.viva = false; p.vuelo = null;
      if (p.oscura) atrapadas.o++; else atrapadas.c++;
      var partes = [];
      for (var i = 0; i < (reducido ? 0 : 9); i++) partes.push({ vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.8) * 2, r: Math.random() * 6, s: 3 + Math.random() * 5 });
      efectos.push({ tipo: 'plumas', x: pos.x, y: pos.y, t0: ahora, dur: reducido ? 300 : 700, col: p.oscura ? COLOR_OSCURA : COLOR_CLARA, partes: partes });
      if (manual) efectos.push({ tipo: 'texto', x: pos.x, y: pos.y, t0: ahora, dur: 900, txt: FRASES[Math.floor(Math.random() * FRASES.length)] });
      actualizarHud();
    }

    function aviso(txt, ms) {
      var a = q('aviso');
      a.innerHTML = txt; a.hidden = false;
      a.classList.remove('entra'); void a.offsetWidth; a.classList.add('entra');
      q('vivo').textContent = a.textContent;
      clearTimeout(avisoTimer);
      avisoTimer = setTimeout(function () { a.hidden = true; }, ms || 2800);
    }

    function alPulsar(e) {
      var r = canvas.getBoundingClientRect();
      var x = (e.clientX - r.left) * (W / r.width), y = (e.clientY - r.top) * (H / r.height);
      if (modo !== 'caza') {
        if (modo === 'espera') aviso('Pulsa <b>🐦 Cazar</b> para empezar a cazar.', 1800);
        return;
      }
      var ahora = performance.now(), radio = tam * (e.pointerType === 'touch' ? 2.4 : 1.6), mejor = null, dMin = Infinity;
      polillas.forEach(function (p) {
        if (!p.viva || p.nace > ahora) return;
        var pos = posicionPx(p, ahora), d = Math.hypot(pos.x - x, pos.y - y);
        if (d < radio && d < dMin) { dMin = d; mejor = p; }
      });
      if (!mejor) { efectos.push({ tipo: 'fallo', x: x, y: y, t0: ahora, dur: 450 }); return; }
      var vivas = contar();
      if (vivas.c + vivas.o <= MIN_SOBREV) { aviso('¡Deja algunas para que tengan crías!', 1800); return; }
      comer(mejor, true);
    }

    function alMover(e) {
      if (e.pointerType !== 'mouse') { puntero = null; return; }
      var r = canvas.getBoundingClientRect();
      puntero = { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
    }

    function cazar() {
      modo = 'caza';
      atrapadas = { c: 0, o: 0 };
      finCaza = Date.now() + DURACION_S * 1000; ultimoReloj = -1;
      q('inicio').hidden = true;
      q('reloj').hidden = false; q('atrapadas').hidden = false;
      lienzo.classList.add('cazando');
      actualizarControles(); actualizarHud();
      q('vivo').textContent = 'Comienza la caza: 30 segundos.';
      canvas.focus && canvas.focus();
    }

    function terminarCaza() {
      if (modo !== 'caza') return;
      modo = 'espera';
      q('reloj').hidden = true;
      lienzo.classList.remove('cazando');
      var total = atrapadas.c + atrapadas.o;
      var msg = total ? 'Atrapaste <b>' + total + '</b>: ' + atrapadas.o + ' oscuras y ' + atrapadas.c + ' claras.' : 'No atrapaste ninguna… ¡las polillas sobreviven todas!';
      cerrarGeneracion();
      aviso(msg + ' Las sobrevivientes tuvieron crías → <b>Generación ' + gen + '</b>', 3800);
    }

    function cerrarGeneracion() {
      var vivas = polillas.filter(function (p) { return p.viva; });
      var muertas = polillas.filter(function (p) { return !p.viva; });
      while (vivas.length < MIN_SOBREV && muertas.length) {
        var rev = muertas.splice(Math.floor(Math.random() * muertas.length), 1)[0];
        rev.viva = true; vivas.push(rev);
      }
      var fin = contar();
      historia.push({ g: gen, claras: inicio.c, oscuras: inicio.o, amb: contaminacion, sobrevC: fin.c, sobrevO: fin.o });
      var cols = [];
      for (var i = 0; i < N; i++) {
        var padre = vivas[Math.floor(Math.random() * vivas.length)];
        var o = padre.oscura;
        if (Math.random() < MUTACION) o = !o;
        cols.push(o);
      }
      gen++;
      poblar(cols);
      actualizarHud(); actualizarControles(); grafico(); revisarMetas();
    }

    function generacionAuto(listoCb) {
      var vivas = polillas.filter(function (p) { return p.viva; });
      var lb = lumCorteza(contaminacion), comidas = [];
      vivas.forEach(function (p) {
        var c = Math.abs((p.oscura ? LUM_OSCURA : LUM_CLARA) - lb);
        if (Math.random() < Math.min(0.85, 0.08 + 0.8 * c)) comidas.push(p);
      });
      while (vivas.length - comidas.length < MIN_SOBREV && comidas.length) comidas.splice(Math.floor(Math.random() * comidas.length), 1);
      atrapadas = { c: 0, o: 0 };
      if (reducido) { comidas.forEach(function (p) { comer(p, false); }); cerrarGeneracion(); listoCb(); return; }
      comidas.forEach(function (p, i) { timers.push(setTimeout(function () { if (!destruido) comer(p, false); }, 80 + i * (900 / Math.max(1, comidas.length)))); });
      timers.push(setTimeout(function () {
        if (destruido) return;
        cerrarGeneracion();
        q('vivo').textContent = 'Los pájaros se comieron ' + (atrapadas.c + atrapadas.o) + ' polillas (' + atrapadas.o + ' oscuras, ' + atrapadas.c + ' claras).';
        listoCb();
      }, 1300));
    }

    function correr(n) {
      modo = 'auto';
      q('inicio').hidden = true;
      actualizarControles();
      var hechas = 0;
      (function paso() {
        if (destruido) return;
        if (hechas >= n) {
          modo = 'espera'; actualizarControles();
          var ult = historia[historia.length - 1];
          aviso('Pasaron ' + n + (n === 1 ? ' generación' : ' generaciones') + '. Ahora hay <b>' + contar().o + '</b> oscuras y <b>' + contar().c + '</b> claras.', 3200);
          return ult;
        }
        hechas++;
        generacionAuto(function () { timers.push(setTimeout(paso, reducido ? 0 : 350)); });
      })();
    }

    function reiniciar() {
      timers.forEach(clearTimeout); timers = [];
      modo = 'espera'; gen = 1; historia = []; efectos = [];
      poblacionInicial();
      q('inicio').hidden = false; q('reloj').hidden = true; q('atrapadas').hidden = true;
      lienzo.classList.remove('cazando');
      actualizarHud(); actualizarControles(); grafico(); revisarMetas();
    }

    /* ---------- Paneles ---------- */
    function actualizarHud() {
      var c = contar();
      q('gen').textContent = gen;
      q('claras').textContent = c.c;
      q('oscuras').textContent = c.o;
      q('atrapadas').querySelector('b').textContent = atrapadas.c + atrapadas.o;
    }

    function actualizarControles() {
      var ocupado = modo !== 'espera';
      q('cazar').hidden = modo === 'caza';
      q('terminar').hidden = modo !== 'caza';
      ['cazar', 'correr1', 'correr5', 'reiniciar'].forEach(function (s) { q(s).disabled = ocupado; });
      q('cont').disabled = ocupado;
      if (modo !== 'caza') q('atrapadas').hidden = modo === 'espera' && historia.length === 0;
    }

    function actualizarAmbiente() {
      q('ambnombre').textContent = nombreAmbiente(contaminacion);
      cont.querySelector('.sim').style.setProperty('--tronco', rgba(colorCorteza(contaminacion)));
    }

    function grafico() {
      var c = contar();
      var datos = historia.map(function (h) { return { et: 'G' + h.g, c: h.claras, o: h.oscuras, amb: h.amb }; });
      datos.push({ et: 'G' + gen, c: c.c, o: c.o, amb: contaminacion, actual: true });
      datos = datos.slice(-12);
      var w = 380, h = 190, izq = 34, der = 8, arr = 18, alto = 120, base = arr + alto;
      var paso = (w - izq - der) / Math.max(datos.length, 6), bw = Math.min(26, paso * 0.68);
      var s = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Gráfico de barras: porcentaje de polillas claras y oscuras en cada generación">';
      [0, 50, 100].forEach(function (v) {
        var y = base - alto * v / 100;
        s += '<line x1="' + izq + '" x2="' + (w - der) + '" y1="' + y + '" y2="' + y + '" class="g-guia"/><text x="' + (izq - 6) + '" y="' + (y + 4) + '" class="g-eje" text-anchor="end">' + v + '%</text>';
      });
      datos.forEach(function (d, i) {
        var x = izq + paso * i + (paso - bw) / 2, tot = Math.max(1, d.c + d.o);
        var ho = alto * d.o / tot, pct = Math.round(100 * d.o / tot);
        s += '<g class="g-barra' + (d.actual ? ' actual' : '') + '"><title>' + d.et + ': ' + d.o + ' oscuras, ' + d.c + ' claras</title>' +
          '<rect x="' + x + '" y="' + arr + '" width="' + bw + '" height="' + (alto - ho) + '" class="g-clara"/>' +
          '<rect x="' + x + '" y="' + (base - ho) + '" width="' + bw + '" height="' + ho + '" class="g-oscura"/>' +
          '<text x="' + (x + bw / 2) + '" y="' + (arr - 5) + '" class="g-pct" text-anchor="middle">' + pct + '%</text>' +
          '<rect x="' + x + '" y="' + (base + 5) + '" width="' + bw + '" height="7" rx="2" fill="' + rgba(colorCorteza(d.amb)) + '" class="g-amb"/>' +
          '<text x="' + (x + bw / 2) + '" y="' + (base + 26) + '" class="g-eje" text-anchor="middle">' + (d.actual ? 'ahora' : d.et) + '</text></g>';
      });
      s += '<text x="' + izq + '" y="' + (h - 4) + '" class="g-nota">% sobre la barra = polillas oscuras</text></svg>';
      q('grafico').innerHTML = s;
    }

    function revisarMetas() {
      var n = historia.length;
      var limpio = historia.some(function (h) { return esLimpio(h.amb); });
      var sucio = historia.some(function (h) { return !esLimpio(h.amb); });
      q('metagen').textContent = '(' + Math.min(n, GEN_META) + '/' + GEN_META + ')';
      q('meta-gen').classList.toggle('ok', n >= GEN_META);
      q('meta-limpio').classList.toggle('ok', limpio);
      q('meta-sucio').classList.toggle('ok', sucio);
      if (!listo && n >= GEN_META && limpio && sucio) {
        listo = true;
        cont.querySelector('.sim-metas').classList.add('completas');
        timers.push(setTimeout(function () { if (!destruido && typeof onListo === 'function') onListo(); }, 300));
      }
    }

    /* ---------- Eventos ---------- */
    var oyentes = [];
    function on(el, ev, fn) { el.addEventListener(ev, fn); oyentes.push([el, ev, fn]); }
    on(canvas, 'pointerdown', alPulsar);
    on(canvas, 'pointermove', alMover);
    on(canvas, 'pointerleave', function () { puntero = null; });
    on(q('cazar'), 'click', cazar);
    on(q('terminar'), 'click', function () { finCaza = Date.now(); terminarCaza(); });
    on(q('correr1'), 'click', function () { correr(1); });
    on(q('correr5'), 'click', function () { correr(5); });
    on(q('reiniciar'), 'click', reiniciar);
    on(q('cont'), 'input', function () {
      contaminacion = Number(this.value);
      pintarCorteza(); actualizarAmbiente(); grafico();
    });
    var ro = raiz.ResizeObserver ? new ResizeObserver(function () { if (Math.abs((lienzo.clientWidth || 0) - W) > 2) medir(); }) : null;
    if (ro) ro.observe(lienzo); else on(raiz, 'resize', medir);

    poblacionInicial();
    medir();
    actualizarAmbiente(); actualizarHud(); actualizarControles(); grafico(); revisarMetas();
    raf = requestAnimationFrame(cuadro);

    return {
      destruir: function () {
        destruido = true;
        cancelAnimationFrame(raf);
        timers.forEach(clearTimeout); clearTimeout(avisoTimer);
        oyentes.forEach(function (o) { o[0].removeEventListener(o[1], o[2]); });
        if (ro) ro.disconnect();
      },
      estado: function () { return { gen: gen, historia: historia.slice(), listo: listo, contaminacion: contaminacion }; }
    };
  };
})(window);
