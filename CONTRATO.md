# Kirki: plantilla de misión (1° medio)

Sitio de estudio para un chico de 14 años, en español de Chile (tuteo). Notebook primero, debe funcionar en celular.
**Para producir una misión no se toca el motor.** Se agregan 3 cosas: el contenido, sus láminas y una entrada en el índice.

## Cómo agregar una misión
1. `misiones/<id>.js` con `window.MISION = {...}` (esquema abajo). Copia `misiones/bio-1-1.js`, es la referencia. `id`: `bio-2-3`, `mat-1-2`, etc.
2. `img/<id>/*.jpg`, máx. 1200 px de ancho, calidad ~80 (~200 KB).
3. Una entrada en `misiones/indice.js` (el orden es el del mapa): `{ id, ramo, numero, titulo, pregunta, img, carta: {nombre, rareza, texto, img}, insignia?: {id, icono, nombre, desc} }`. `ramo` debe ser uno de: Biología, Matemática, Lenguaje, Historia, Física, Química, Inglés.
4. Probar: `node --check misiones/<id>.js`, completar la misión en el navegador a 375 px.

## Técnica
- HTML/CSS/JS estático, sin build, sin CDN ni dependencias. Debe abrir con doble clic (file://): scripts clásicos, sin módulos ES, sin fetch de contenido.
- El motor carga `misiones/<id>.js` bajo demanda (`#<id>` en la URL).
- Avance en `localStorage`, clave `kirki:v1`, por `id`: **nunca renombrar un `id` publicado ni los `id` de sus preguntas**.
- Sin nombres reales ni datos personales. `noindex`.
- No subir material MINEDUC al repo.

## Esquema de `window.MISION`
```js
{
  id, ramo, titulo,
  gancho: { img, pregunta, texto },                 // texto <= 60 palabras
  descubre: [ { titulo, texto, img, dato? } ],      // 6 a 8 pantallas, texto <= 70 palabras
  experimenta: { titulo, instrucciones, pasos: [ ...laboratorios ] },  // 2 o 3 pasos, ~10 min
  desafio: [ // 18 preguntas: 6 temas x 3 (la 2a y 3a son variantes para reintento); ~1/3 NO es de alternativas
    { id, tema, tipo: "alternativas", enunciado, opciones: [], correcta: 0, pista, explicacion },
    { id, tema, tipo: "numero",  enunciado, respuesta: 40, tolerancia: 0, pista, explicacion },
    { id, tema, tipo: "ordenar", enunciado, items: ["en el orden correcto"], pista, explicacion },
    { id, tema, tipo: "unir",    enunciado, pares: [["izq","der"]], pista, explicacion }
  ],
  botin: { resumen: ["5 ideas"], tarjetas: [{ frente, dorso }], carta: { nombre, rareza, texto, img } }
}
```

## Laboratorios (`assets/labs.js`): combinar, no programar
```js
{ tipo: "explorar", titulo, texto, estratos: false, items: [{ nombre, texto, img?, capa? }] }
  // destapar y leer. estratos:true = excavación por capas de arriba hacia abajo (usa `capa`)
{ tipo: "ordenar", titulo, texto, extremos: ["arriba", "abajo"], items: [{ nombre, texto?, img? }] }
  // items en el orden correcto; se muestran barajados
{ tipo: "emparejar", titulo, texto, pares: [{ a, b, img? }], porque? }
{ tipo: "decidir", titulo, texto, casos: [{ situacion, img?, opciones: [{ texto, ok, respuesta }] }] }
{ tipo: "simulador", titulo, texto,
  controles: [{ id, nombre, min, max, paso, valor, unidad? }],
  calcular: function (v) { return [{ nombre, valor, max, unidad? }]; },
  retos: [{ texto, cumple: function (v, r) { return true; } }] }
  // deslizadores + barras en vivo; termina al cumplir todos los retos
```
(`experimenta.sim: "polillas"` es el simulador a medida de la 1.4; no hacer más de esos.)

## Sesión y control de descarte (ya lo hace el motor)
Gancho → Descubre → Experimenta → Desafío → Botín. Una pregunta a la vez, opciones barajadas; cada tema paga XP una sola vez (100 si acierta a la primera su primera pregunta, 40 si lo logra después; reintentos y variantes no vuelven a sumar); al 2º error se encola una variante; respuesta en < 4 s no da XP ni dominio. Aprueba con >= 80% de los temas al primer intento (5 de 6).

## Contenido
- Fuente: el rango de páginas de la misión en `material/md/` (ver `mapas/<ramo>.md`), nunca el libro completo.
- **Verificar toda fecha y cifra contra una segunda fuente**: el texto MINEDUC tiene errores.
- Distractores verosímiles; la correcta no debe ser siempre la más larga. La pista orienta sin regalar la respuesta.
- Ganchos chilenos y concretos; humor breve en los `dato`.

## Láminas
- Estilo elegido: `painterly adventure storybook illustration, golden light, deep greens and amber, no text`, acuarela de libro ilustrado, pasando como referencia de estilo `D:\Plugin\kirki-1medio\pruebas-imagen\agy-1.jpg`.
- Sin texto dentro de la imagen. SVG solo para datos, fórmulas o geometría.
- **Presupuesto: 6-7 imágenes nuevas por misión**; reutilizar láminas de Descubre en laboratorios y carta.
- Proveedor: primero Magnific gratis (~4 por día; sirve para paisajes y objetos, falla en animales y esqueletos), luego Nano Banana en Antigravity (mejor resultado; tope de capacidad que se agota rápido). Revisar cada imagen antes de publicarla. Si un proveedor llega a su tope, parar y avisar a Luis.
- Si falta un `.jpg` la app se ve igual (degradado), así que una misión se puede publicar antes que sus láminas.

## Publicar
Push a `main` de `sitio/` y luego, en la terminal real desde `sitio/`: `npx -y vercel@latest deploy --prod --yes --scope luisflores1`. Solo cuentas personales.

## Color por ramo
El color base y la hoja del cuaderno se cambian por ramo en `assets/estilos.css`, bloque `:root[data-ramo="..."]` (copiar el de Química). Sin bloque, el ramo usa el verde de Biología.
