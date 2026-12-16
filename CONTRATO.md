# Piloto: misión 1.4 "Darwin en Chile" (Biología, 1° medio)

Sitio de estudio para un chico de 14 años, en español de Chile (tuteo). Notebook primero, debe funcionar en celular.

## Técnica
- HTML/CSS/JS estático, sin build, sin CDN ni dependencias. **Debe abrir con doble clic (file://)**: scripts clásicos, sin módulos ES, sin fetch.
- Avance en `localStorage`, clave `kirki:v1`.
- Sin nombres reales ni datos personales. `<meta name="robots" content="noindex">`.

## Archivos
```
sitio/index.html
sitio/assets/estilos.css
sitio/assets/motor.js          misión, preguntas, XP, control de descarte, panel de padres
sitio/assets/sim-polillas.js   simulador; expone window.SIMS.polillas(contenedor, onListo)
sitio/misiones/bio-1-4.js      SOLO contenido: window.MISION = {...}
sitio/img/*.jpg                las pone el coordinador
```

## Esquema de `window.MISION`
```js
{
  id: "bio-1-4", ramo: "Biología", titulo: "Darwin en Chile",
  gancho: { img: "img/gancho.jpg", pregunta: "...", texto: "..." },      // texto <= 60 palabras
  descubre: [ // 6 a 8 pantallas, cada una <= 70 palabras y SIEMPRE con img o svg
    { titulo, texto, img: "img/....jpg" , svg: "<svg viewBox=...>...</svg>", dato: "opcional" }
  ],
  experimenta: { sim: "polillas", titulo, instrucciones },
  desafio: [ // 18 preguntas; cada `tema` tiene >= 3 (la 2a y 3a son variantes para reintento)
    { id, tema, tipo: "alternativas", enunciado, opciones: ["..",".."], correcta: 0, pista, explicacion },
    { id, tema, tipo: "numero",  enunciado, respuesta: 40, tolerancia: 0, pista, explicacion },
    { id, tema, tipo: "ordenar", enunciado, items: ["en el orden correcto", "..."], pista, explicacion },
    { id, tema, tipo: "unir",    enunciado, pares: [["izq","der"]], pista, explicacion }
  ], // 6 temas x 3 preguntas; ~1/3 NO es de alternativas
  botin: { resumen: ["5 ideas clave"], tarjetas: [{ frente, dorso }], carta: { nombre, rareza, texto, img: "img/carta.jpg" } }
}
```
Imágenes disponibles (solo estas en `img`; todo lo demás va como `svg` inline):
`img/gancho.jpg` Darwin desembarca en la costa de Chile · `img/beagle.jpg` el Beagle entre canales australes · `img/pinzones.jpg` pinzones con picos distintos · `img/terremoto.jpg` Darwin ante Concepción tras el terremoto de 1835 · `img/polillas.jpg` polillas clara y oscura en un tronco · `img/carta.jpg` zorro de Darwin · `img/mapa.jpg` portada: mapa ilustrado de un mundo con 7 territorios.

## Flujo
Portada (mapa, avatar, XP, racha) → Gancho → Descubre → Experimenta → Desafío → Botín. Barra de progreso de la misión. Se puede salir y retomar.

## Control de descarte (requisito central)
- Una pregunta a la vez; opciones barajadas.
- Acierto al 1er intento: 100 XP, tema "dominado" en esa pregunta. 1er error: pista, acierto luego vale 40 XP. 2º error: se muestra explicación, 0 XP, y **se encola otra pregunta del mismo tema** (variante) más adelante.
- Primer envío en < 4 s: se registra alerta "posible adivinación"; si acertó no da XP ni dominio y se encola una variante.
- Intentos persistidos al instante: recargar no los reinicia.
- El desafío presenta 1 pregunta por tema (6) + las variantes encoladas. Misión aprobada con >= 80% de temas acertados al primer intento; si no, botón "Reintentar" que usa variantes. El historial de errores nunca se borra al reintentar.

## Gamificación
XP, nivel, racha de días, avatar elegible (6 opciones SVG), insignias (4 o más), carta coleccionable al aprobar, tienda de premios vacía editable desde el panel de padres.

## Panel de padres
Entrada discreta en la portada, con PIN de 4 dígitos que se crea la primera vez. Muestra por tema: aciertos al 1er intento, cantidad de errores, tiempo medio por pregunta, alertas de adivinación; tiempo total y fechas de estudio. Permite editar premios (nombre + costo en XP) y reiniciar la misión (con confirmación).

## Simulador de polillas
Selección natural: polillas claras y oscuras sobre corteza; deslizador de contaminación (color del tronco); el jugador hace de pájaro y caza 30 s (clic/tap) o deja correr; luego se ve la población por generaciones en un gráfico. Llama `onListo()` tras ver >= 5 generaciones con dos ambientes distintos. Canvas o SVG, animado, divertido.

## Diseño
Nada de dashboard genérico. Mundo ilustrado de aventura; Biología = expedición naturalista (cuaderno de campo, verdes profundos, papel, acentos ámbar). Imágenes grandes, microanimaciones, celebración al acertar, respeta `prefers-reduced-motion`, contraste AA, usable con teclado. Si falta un `.jpg`, debe verse bien igual (degradado de fondo).
