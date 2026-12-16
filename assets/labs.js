(function (raiz) {
  'use strict';

  function montar(contenedor, pasos, onListo, { esc, foto, barajar }) {
    let indice = 0;
    const boton = (texto, clase = 'btn-sec') =>
      '<button type="button" class="btn ' + clase + '">' + esc(texto) + '</button>';
    const texto = (valor) => valor ? '<p>' + esc(valor) + '</p>' : '';
    const imagen = (src) => src ? foto(src, 'lab-foto') : '';
    const botones = (nodo) => Array.from(nodo.querySelectorAll('button'));

    function explorar(nodo, paso, listo, aviso) {
      const golpes = paso.items.map(() => 0);
      const meta = paso.estratos ? 3 : 1;
      nodo.innerHTML = (paso.estratos ? '<p class="lab-superficie">Superficie</p>' : '') +
        '<ol class="lab-hallazgos' + (paso.estratos ? ' estratos' : '') + '">' +
        paso.items.map((item, i) =>
          '<li class="lab-capa"><div class="lab-cubierta">' +
          (paso.estratos ? '<span>' + esc(item.capa) + '</span>' : '') +
          '<button type="button" class="btn btn-sec"' +
          (paso.estratos && i ? ' disabled' : '') + '>' +
          (paso.estratos ? 'Excavar (0/3)' : 'Destapar hallazgo ' + (i + 1)) + '</button></div>' +
          '<article class="lab-hallazgo" tabindex="-1" hidden>' + imagen(item.img) +
          '<h3>' + esc(item.nombre) + '</h3>' + texto(item.texto) + '</article></li>'
        ).join('') + '</ol>';
      const controles = botones(nodo);
      if (!controles.length) listo();
      controles.forEach((control, i) => {
        control.onclick = () => {
          const capa = control.closest('.lab-capa');
          const cubierta = control.parentElement;
          golpes[i] += 1;
          if (paso.estratos) capa.dataset.golpes = golpes[i];
          if (golpes[i] < meta) {
            control.textContent = 'Excavar (' + golpes[i] + '/3)';
            aviso.textContent = 'Quitaste tierra. Quedan ' + (meta - golpes[i]) + (meta - golpes[i] === 1 ? ' golpe.' : ' golpes.');
            return;
          }
          cubierta.hidden = true;
          const hallazgo = capa.querySelector('article');
          hallazgo.hidden = false;
          hallazgo.focus();
          aviso.textContent = 'Hallazgo descubierto.';
          if (paso.estratos && controles[i + 1]) controles[i + 1].disabled = false;
          if (golpes.every((n) => n === meta)) listo();
        };
      });
    }

    function ordenar(nodo, paso, listo, aviso) {
      const orden = barajar(paso.items.length, true);
      if (orden.length > 1 && orden.every((id, i) => id === i)) orden.push(orden.shift());
      const extremos = paso.extremos || [];
      nodo.innerHTML = texto(extremos[0]) + '<ol class="orden-lista"></ol>' + texto(extremos[1]) + boton('Comprobar');
      const lista = nodo.querySelector('ol');
      const comprobar = nodo.lastElementChild;
      function pintar(errores = []) {
        lista.innerHTML = orden.map((id, i) => {
          const item = paso.items[id];
          return '<li class="orden-item' + (errores.includes(i) ? ' lab-error' : '') + '">' + imagen(item.img) +
            '<div class="lab-item"><strong>' + esc(item.nombre) + '</strong>' + texto(item.texto) +
            (errores.includes(i) ? '<span>Fuera de lugar</span>' : '') + '</div>' +
            '<div class="lab-flechas">' + [-1, 1].map((d) => {
              const accion = d < 0 ? 'Subir ' : 'Bajar ';
              return '<button type="button" class="btn btn-sec" aria-label="' + esc(accion + item.nombre) +
                '"' + (orden[i + d] === undefined ? ' disabled' : '') + '>' + (d < 0 ? '↑' : '↓') + '</button>';
            }).join('') + '</div></li>';
        }).join('');
      }
      lista.onclick = (e) => {
        const control = e.target.closest('button');
        if (!control) return;
        const fila = control.closest('li');
        const i = Array.from(lista.children).indexOf(fila);
        const direccion = botones(fila).indexOf(control);
        const j = i + (direccion === 0 ? -1 : 1);
        [orden[i], orden[j]] = [orden[j], orden[i]];
        pintar();
        aviso.textContent = paso.items[orden[j]].nombre + ' quedó en la posición ' + (j + 1) + '.';
        const flechas = botones(lista.children[j]);
        (flechas[direccion].disabled ? flechas[1 - direccion] : flechas[direccion]).focus();
      };
      comprobar.onclick = () => {
        const errores = orden.map((id, i) => id === i ? -1 : i).filter((i) => i >= 0);
        pintar(errores);
        if (errores.length) { aviso.textContent = 'Revisa los elementos fuera de lugar.'; return; }
        aviso.textContent = '¡Orden correcto!';
        botones(nodo).forEach((control) => { control.disabled = true; });
        listo(true);
      };
      pintar();
    }

    function emparejar(nodo, paso, listo, aviso) {
      const orden = barajar(paso.pares.length, true);
      const unidos = new Set();
      let seleccionado = null;
      nodo.innerHTML = '<div class="lab-pares"><div role="group" aria-label="Elementos">' + paso.pares.map((par) =>
        '<button type="button" class="btn btn-sec" aria-pressed="false">' + imagen(par.img) + esc(par.a) + '</button>'
      ).join('') + '</div><div role="group" aria-label="Coincidencias">' + orden.map((id) => boton(paso.pares[id].b)).join('') + '</div></div>';
      const [izq, der] = Array.from(nodo.firstElementChild.children, botones);
      if (!izq.length) listo();
      izq.forEach((control, i) => {
        control.onclick = () => {
          seleccionado = seleccionado === i ? null : i;
          izq.forEach((el, j) => el.setAttribute('aria-pressed', unidos.has(j) || seleccionado === j));
          aviso.textContent = seleccionado == null ? '' : 'Ahora elige su pareja.';
        };
      });
      der.forEach((control, j) => {
        control.onclick = () => {
          if (seleccionado == null) { aviso.textContent = 'Primero elige un elemento a la izquierda.'; return; }
          const id = orden[j];
          if (id !== seleccionado) {
            control.classList.remove('lab-sacude');
            void control.offsetWidth;
            control.classList.add('lab-sacude');
            aviso.textContent = 'Esa pareja no coincide. Prueba con otra.';
            return;
          }
          unidos.add(id);
          seleccionado = null;
          [izq[id], control].forEach((el) => { el.classList.add('lab-acierto'); el.disabled = true; });
          const par = paso.pares[id];
          aviso.textContent = 'Coinciden ' + par.a + ' y ' + par.b + '.';
          if (unidos.size === paso.pares.length) {
            if (paso.porque) aviso.textContent += ' ' + paso.porque;
            listo(true);
          } else izq.find((el) => !el.disabled).focus();
        };
      });
    }

    function decidir(nodo, paso, listo, aviso) {
      let caso = 0;
      if (!paso.casos.length) { listo(); return; }
      function pintar(enfocar) {
        const actual = paso.casos[caso];
        nodo.innerHTML = '<p class="sobretitulo">Caso ' + (caso + 1) + ' de ' + paso.casos.length + '</p>' +
          '<h3 tabindex="-1">' + esc(actual.situacion) + '</h3>' + imagen(actual.img) +
          '<div class="lab-opciones">' + actual.opciones.map((opcion) => boton(opcion.texto)).join('') + '</div>' +
          boton('Siguiente caso', 'btn-principal');
        const siguiente = nodo.lastElementChild;
        siguiente.hidden = true;
        siguiente.onclick = () => { caso += 1; aviso.textContent = ''; pintar(true); };
        const opciones = botones(nodo.querySelector('.lab-opciones'));
        opciones.forEach((control, i) => {
          control.onclick = () => {
            const opcion = actual.opciones[i];
            opciones.forEach((el) => el.classList.remove('lab-error'));
            aviso.textContent = opcion.respuesta;
            if (!opcion.ok) { control.classList.add('lab-error'); return; }
            control.classList.add('lab-acierto');
            opciones.forEach((el) => { el.disabled = true; });
            if (caso + 1 === paso.casos.length) listo(true);
            else { siguiente.hidden = false; siguiente.focus(); }
          };
        });
        if (enfocar) nodo.querySelector('h3').focus();
      }
      pintar(false);
    }

    function simulador(nodo, paso, listo) {
      const valores = Object.fromEntries(paso.controles.map((c) => [c.id, Number(c.valor)]));
      const logros = paso.retos.map(() => false);
      nodo.innerHTML = '<div class="lab-controles">' + paso.controles.map((c) =>
        '<label><span>' + esc(c.nombre) + ' <output aria-hidden="true"></output></span><input type="range" min="' +
        esc(c.min) + '" max="' + esc(c.max) + '" step="' + esc(c.paso) + '" value="' + esc(c.valor) + '"></label>'
      ).join('') + '</div><div class="lab-grafico" aria-label="Resultados del simulador"></div>' +
        '<ul class="lab-retos" aria-label="Retos" aria-live="polite"></ul>';
      const grafico = nodo.querySelector('.lab-grafico');
      const retos = nodo.querySelector('.lab-retos');
      const cantidades = nodo.querySelectorAll('output');
      const rangos = nodo.querySelectorAll('input');
      const conUnidad = (valor, unidad) => valor + (unidad ? ' ' + unidad : '');
      function actualizar() {
        paso.controles.forEach((c, i) => {
          const valor = conUnidad(valores[c.id], c.unidad);
          cantidades[i].textContent = valor;
          rangos[i].setAttribute('aria-valuetext', valor);
        });
        const resultados = paso.calcular(valores);
        grafico.innerHTML = resultados.map((r) =>
          '<div><span>' + esc(r.nombre) + '</span> <b>' + esc(conUnidad(r.valor, r.unidad)) + '</b>' +
          '<meter aria-label="' + esc(r.nombre) + '" min="0" max="' + esc(r.max) +
          '" value="' + esc(r.valor) + '"></meter></div>'
        ).join('');
        paso.retos.forEach((reto, i) => { logros[i] = logros[i] || !!reto.cumple(valores, resultados); });
        const lista = paso.retos.map((reto, i) => '<li><span aria-hidden="true">' + (logros[i] ? '✓' : '○') +
          '</span> <span class="sr">' + (logros[i] ? 'Completado: ' : 'Pendiente: ') + '</span>' + esc(reto.texto) + '</li>').join('');
        if (retos.innerHTML !== lista) retos.innerHTML = lista;
        if (logros.every(Boolean)) listo();
      }
      rangos.forEach((rango, i) => {
        rango.oninput = () => { valores[paso.controles[i].id] = rango.valueAsNumber; actualizar(); };
      });
      actualizar();
    }

    const tipos = { explorar, ordenar, emparejar, decidir, simulador };
    function mostrar(enfocar) {
      const paso = pasos[indice];
      contenedor.innerHTML = '<article class="papel lab-paso"><p class="sobretitulo">Paso ' + (indice + 1) +
        ' de ' + pasos.length + '</p><h2 tabindex="-1">' + esc(paso.titulo) + '</h2>' + texto(paso.texto) +
        '<div class="lab-actividad"></div><p class="lab-aviso" role="status"></p><div class="lab-continuar">' +
        boton('Continuar', 'btn-principal') + '</div></article>';
      const actividad = contenedor.querySelector('.lab-actividad');
      const aviso = contenedor.querySelector('.lab-aviso');
      const continuar = contenedor.querySelector('.lab-continuar button');
      continuar.disabled = true;
      continuar.onclick = () => {
        indice += 1;
        if (indice < pasos.length) mostrar(true);
        else {
          continuar.hidden = true;
          onListo();
          const desafio = document.getElementById('btn-desafio');
          if (desafio) desafio.focus();
        }
      };
      const iniciar = tipos[paso.tipo];
      if (iniciar) iniciar(actividad, paso, (centrar) => {
        continuar.disabled = false;
        if (centrar) continuar.focus();
      }, aviso);
      else aviso.textContent = 'Este paso del laboratorio no está disponible.';
      if (enfocar) contenedor.querySelector('h2').focus();
    }

    if (pasos.length) mostrar(false);
    else onListo();
  }

  raiz.KirkiLabs = { montar };
})(window);
