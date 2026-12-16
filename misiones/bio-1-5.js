window.MISION = {
  id: "bio-1-5",
  ramo: "Biología",
  titulo: "La carta de Ternate",
  gancho: {
    img: "img/bio-1-5/gancho.jpg",
    pregunta: "Llevas 20 años trabajando en tu gran idea y alguien te la manda escrita por correo. ¿Qué haces?",
    texto: "Inglaterra, junio de 1858. Charles Darwin abre un sobre que viene desde la otra punta del mundo. Un naturalista joven, Alfred Russel Wallace, le pide opinión sobre un ensayo que escribió entre ataques de fiebre. Darwin lee y se queda helado: es su teoría. La misma que lleva dos décadas guardando en un cajón."
  },

  descubre: [
    {
      titulo: "¿Qué es una teoría científica?",
      img: "img/bio-1-5/teoria.jpg",
      texto: "En la calle, “es solo una teoría” significa “es una corazonada”. En ciencia es lo contrario: una teoría es una explicación de cómo funciona algo, construida con muchísimas observaciones y experimentos, puesta a prueba y discutida por otros científicos. Se observa, se propone una hipótesis, se intenta comprobar y se debate.",
      dato: "La gravedad también es “solo una teoría”. No te recomendamos ponerla a prueba desde el techo."
    },
    {
      titulo: "Sobre hombros de otros",
      img: "img/bio-1-5/precursores.jpg",
      texto: "Darwin no partió de cero. Linneo había ordenado a los seres vivos en grupos. Mary Anning desenterraba reptiles marinos que ya no existían: había extinción. Charles Lyell mostró que procesos lentos cambian la Tierra: hubo muchísimo tiempo. Y Lamarck se había atrevido a decir que las especies cambian.",
      dato: "Mary Anning empezó buscando fósiles de niña para venderlos a los turistas. Por ser mujer, no la dejaban entrar a la Sociedad Geológica."
    },
    {
      titulo: "La idea de Lamarck",
      img: "img/bio-1-5/lamarck.jpg",
      texto: "En 1809, Jean-Baptiste Lamarck propuso que un animal cambia su cuerpo por el uso y el desuso, y que hereda esos cambios a sus crías: la jirafa estira el cuello toda su vida y sus hijos nacen con el cuello más largo. Acertó en que las especies cambian. Falló en el mecanismo: lo adquirido así no se hereda.",
      dato: "Si tuviera razón, los hijos de un guitarrista nacerían sabiendo tocar."
    },
    {
      titulo: "La pieza que faltaba: Malthus",
      img: "img/bio-1-5/malthus.jpg",
      texto: "En 1798, el economista Thomas Malthus advirtió que una población puede crecer más rápido que su comida. Darwin y Wallace lo leyeron, por separado, y lo aplicaron a plantas y animales: nacen más de los que pueden sobrevivir. Entonces compiten, y si no son todos iguales, algunos tienen más probabilidades de vivir y dejar crías.",
      dato: "Los dos resolvieron un problema de biología leyendo economía. Nunca sabes qué prueba te va a salvar la otra."
    },
    {
      titulo: "Dos nombres, una teoría",
      img: "img/bio-1-5/linneana.jpg",
      texto: "El 1 de julio de 1858 se leyeron en la Sociedad Linneana de Londres textos de ambos. Ninguno estaba: Wallace seguía en el archipiélago malayo y Darwin acababa de perder a un hijo pequeño. Al año siguiente, en 1859, Darwin publicó El origen de las especies. La teoría es de los dos, y cada uno llegó por su camino.",
      dato: "Años después Wallace escribió un libro y lo tituló “Darwinismo”. Eso es ser buena persona."
    },
    {
      titulo: "Cuatro condiciones, y un caso en Arica",
      img: "img/bio-1-5/camarones.jpg",
      texto: "Para que haya selección natural se necesita variabilidad, una presión selectiva, reproducción diferencial y herencia. En Quebrada de Camarones el agua tiene naturalmente más de 1.000 µg/L de arsénico, cien veces el límite de la OMS. Tras miles de años, es muy frecuente allí una variante genética que ayuda a eliminarlo.",
      dato: "Ni Darwin ni Wallace sabían de dónde salía la variabilidad. La respuesta llegó en el siglo XX con la genética: mutaciones y recombinación."
    }
  ],

  experimenta: {
    titulo: "El juicio",
    instrucciones: "Eres juez. Escucha a las partes, arma la cadena del argumento ganador y dicta sentencia con evidencia.",
    pasos: [
      {
        tipo: "explorar",
        titulo: "Los testigos",
        texto: "El caso: ¿por qué los guanacos de hoy corren rápido? Escucha a cada testigo.",
        items: [
          { nombre: "Lamarck", img: "img/bio-1-5/lamarck.jpg", texto: "“Sus antepasados corrieron toda la vida para escapar del puma. Sus patas se fortalecieron con el uso y heredaron esas patas fortalecidas a sus crías.”" },
          { nombre: "Darwin", img: "img/bio-1-5/gancho.jpg", texto: "“Siempre hubo guanacos algo más rápidos que otros. El puma atrapaba más a los lentos. Los rápidos dejaron más crías, y sus crías heredaron la velocidad.”" },
          { nombre: "Wallace", img: "img/bio-1-5/linneana.jpg", texto: "“Suscribo lo dicho por mi colega. Lo pensé por mi cuenta, con fiebre, en una isla. Nacen más de los que pueden sobrevivir: ahí está la clave.”" },
          { nombre: "Peritaje de genética", img: "img/bio-1-5/camarones.jpg", texto: "“Entrenar un músculo no modifica la información genética que reciben los hijos. Las diferencias heredables aparecen por mutación y recombinación, al azar.”" }
        ]
      },
      {
        tipo: "ordenar",
        titulo: "La cadena de la selección natural",
        texto: "Arma el argumento de Darwin y Wallace, paso por paso.",
        extremos: ["Primero", "Al final"],
        items: [
          { nombre: "Los guanacos de una población no corren todos igual", texto: "Variabilidad" },
          { nombre: "El puma caza guanacos", texto: "Presión selectiva" },
          { nombre: "Los más rápidos sobreviven y tienen más crías", texto: "Reproducción diferencial" },
          { nombre: "Las crías heredan la velocidad de sus padres", texto: "Herencia" },
          { nombre: "Tras muchas generaciones, la población es más rápida", texto: "Adaptación" }
        ]
      },
      {
        tipo: "decidir",
        titulo: "Dicta sentencia",
        texto: "Te presentan tres pruebas. Decide qué permite concluir cada una.",
        casos: [
          {
            situacion: "Prueba A: a una línea de ratones se les cortó la cola durante muchas generaciones. Todas sus crías siguieron naciendo con cola (lo hizo August Weismann en la década de 1880).",
            opciones: [
              { texto: "Apoya a Lamarck: faltó cortar más colas.", ok: false, respuesta: "Fueron cientos de ratones y ni un cambio. ¿Qué predecía Lamarck?" },
              { texto: "Va contra la herencia de cambios adquiridos en vida.", ok: true, respuesta: "Así es. Algo que le pasa al cuerpo durante la vida no pasa por eso a las crías. (Un lamarckista alegaría que cortar no es “desuso”, y es un buen alegato.)" },
              { texto: "Demuestra que las especies no cambian.", ok: false, respuesta: "Eso es mucho más de lo que la prueba dice. Solo habla de cómo NO cambian." }
            ]
          },
          {
            situacion: "Prueba B: en Quebrada de Camarones, la variante que ayuda a eliminar arsénico es mucho más frecuente que en localidades del sur de Chile sin ese problema.",
            opciones: [
              { texto: "Calza con selección natural.", ok: true, respuesta: "Sí: variabilidad heredable, presión selectiva (el arsénico) y, con las generaciones, más portadores de la variante." },
              { texto: "Calza con Lamarck: tomar arsénico creó la variante.", ok: false, respuesta: "La presión no fabrica la variante por encargo. ¿Qué hace con las que ya existen?" },
              { texto: "No dice nada, porque son personas.", ok: false, respuesta: "La selección natural también ha actuado sobre nuestra especie." }
            ]
          },
          {
            situacion: "Prueba C: la fiscalía alega que la teoría es inválida porque Darwin no sabía cómo se heredaban los rasgos.",
            opciones: [
              { texto: "Ha lugar: se anula la teoría.", ok: false, respuesta: "¿Que falte una pieza borra la evidencia de todas las demás?" },
              { texto: "No ha lugar: faltaba una pieza, y la genética la aportó después.", ok: true, respuesta: "Sentencia firme. Las teorías se completan y se corrigen con evidencia nueva." },
              { texto: "No ha lugar: Darwin nunca se equivocaba.", ok: false, respuesta: "Ganaste por la razón equivocada. Darwin se equivocó en varias cosas, entre ellas la herencia." }
            ]
          }
        ]
      }
    ]
  },

  desafio: [
    { id: "te1", tema: "Qué es una teoría", tipo: "alternativas", enunciado: "En ciencia, una teoría es…", opciones: ["Una opinión todavía sin ninguna prueba", "Una explicación respaldada por muchas observaciones y puesta a prueba", "Un hecho que ya nunca se puede revisar", "Lo que piensa el científico más famoso"], correcta: 1, pista: "Ni es una corazonada ni es intocable.", explicacion: "Una teoría científica explica un fenómeno, se apoya en mucha evidencia y sigue abierta a revisión." },
    { id: "te2", tema: "Qué es una teoría", tipo: "ordenar", enunciado: "Ordena un camino típico hacia una teoría científica.", items: ["Observar algo que llama la atención", "Formular una hipótesis que lo explique", "Poner a prueba la hipótesis con datos o experimentos", "Discutir los resultados con otros científicos", "Integrar lo que resiste en una teoría"], pista: "Antes de explicar algo, hay que haberlo visto.", explicacion: "En la práctica hay idas y vueltas, pero observación, hipótesis, prueba y discusión están siempre." },
    { id: "te3", tema: "Qué es una teoría", tipo: "alternativas", enunciado: "Aparece evidencia sólida que contradice una parte de una teoría. ¿Qué es lo científico?", opciones: ["Esconder la evidencia", "Revisar o ajustar esa parte de la teoría", "Votar quién tiene razón", "Declarar que la ciencia no sirve"], correcta: 1, pista: "El conocimiento científico es tentativo y dinámico.", explicacion: "Las teorías se ajustan cuando la evidencia lo exige. Esa capacidad de corregirse es su fortaleza." },

    { id: "pre1", tema: "Los que vinieron antes", tipo: "unir", enunciado: "Une a cada persona con su aporte.", pares: [["Linneo", "Clasificó a los seres vivos en grupos"], ["Mary Anning", "Fósiles de animales extintos"], ["Lyell", "Cambios lentos y graduales en la Tierra"]], pista: "Hay un botánico, una buscadora de fósiles y un geólogo.", explicacion: "Clasificación, extinción y tiempo geológico: tres piezas que Darwin necesitaba." },
    { id: "pre2", tema: "Los que vinieron antes", tipo: "alternativas", enunciado: "¿Por qué le servían a Darwin las ideas de Lyell, que era geólogo?", opciones: ["Porque Lyell descubrió el ADN", "Porque la evolución gradual necesita que haya pasado muchísimo tiempo", "Porque Lyell financió la publicación", "Porque Lyell había propuesto antes la selección natural"], correcta: 1, pista: "Si la Tierra tuviera solo unos miles de años, ¿qué le faltaría a la evolución?", explicacion: "Si la Tierra cambia por procesos lentos, es muy antigua, y eso da el tiempo que la evolución requiere." },
    { id: "pre3", tema: "Los que vinieron antes", tipo: "alternativas", enunciado: "¿Qué puso en aprietos la idea de que las especies son fijas, gracias a fósiles como los de Mary Anning?", opciones: ["Que había animales del pasado que hoy no existen", "Que todos los fósiles eran de peces", "Que los fósiles aparecen solo en Inglaterra", "Que los huesos pesan más que la roca"], correcta: 0, pista: "Encontraba esqueletos de animales que nadie había visto vivos.", explicacion: "Si hubo especies que desaparecieron, el catálogo de la vida no ha sido siempre el mismo." },

    { id: "la1", tema: "Lamarck contra Darwin", tipo: "unir", enunciado: "Una población de flamencos tiene patas largas. Une cada frase con quién la diría.", pares: [["Estiraron las patas al vadear y heredaron ese estirón", "Lamarck"], ["Ya había patas más largas y esos dejaron más crías", "Darwin y Wallace"], ["Siempre han sido idénticos a hoy", "Un defensor de que las especies son fijas"]], pista: "Fíjate qué viene primero en cada frase: ¿el esfuerzo o la diferencia?", explicacion: "En Lamarck el cambio nace del uso. En Darwin y Wallace la diferencia ya existe y el ambiente selecciona." },
    { id: "la2", tema: "Lamarck contra Darwin", tipo: "alternativas", enunciado: "¿En qué SÍ tenía razón Lamarck?", opciones: ["En que lo entrenado en vida se hereda", "En que las especies cambian con el tiempo", "En que las jirafas deciden tener cuello largo", "En que el desuso borra un órgano en una generación"], correcta: 1, pista: "Su error estuvo en el cómo.", explicacion: "Lamarck fue de los primeros en proponer que las especies evolucionan. Falló en el mecanismo." },
    { id: "la3", tema: "Lamarck contra Darwin", tipo: "alternativas", enunciado: "¿Cuál observación sería difícil de explicar para Lamarck y fácil para Darwin y Wallace?", opciones: ["Un deportista tiene piernas fuertes", "En una población aumenta el color que camufla mejor, algo que ningún animal puede conseguir esforzándose", "Los hijos se parecen a sus padres", "Las especies de hoy son distintas de las antiguas"], correcta: 1, pista: "Busca un rasgo que no se pueda ejercitar.", explicacion: "Nadie se camufla a fuerza de entrenar. La selección sobre variantes que ya existen sí lo explica." },

    { id: "ma1", tema: "Malthus y la competencia", tipo: "alternativas", enunciado: "¿Qué idea tomaron Darwin y Wallace de Malthus?", opciones: ["Que las poblaciones pueden crecer más que sus recursos", "Que la comida es infinita", "Que solo los humanos compiten", "Que los animales se ponen de acuerdo para no reproducirse"], correcta: 0, pista: "Muchas bocas, poca comida.", explicacion: "Si nacen más de los que pueden sobrevivir, hay competencia, y las diferencias entre individuos importan." },
    { id: "ma2", tema: "Malthus y la competencia", tipo: "numero", enunciado: "En una laguna nacen 500 renacuajos, pero hay comida para que lleguen a adultos solo 40. ¿Cuántos no llegarán?", respuesta: 460, tolerancia: 0, pista: "Resta los que sí pueden.", explicacion: "500 − 40 = 460. Qué renacuajos quedan entre esos 40 no es del todo azar: ahí actúa la selección." },
    { id: "ma3", tema: "Malthus y la competencia", tipo: "alternativas", enunciado: "Nacen más individuos de los que pueden sobrevivir, pero todos son exactamente idénticos. ¿Habrá selección natural?", opciones: ["Sí, porque hay competencia", "No, porque sin variabilidad no hay rasgos entre los cuales seleccionar", "Sí, pero solo en invierno", "No, porque la selección necesita que no haya competencia"], correcta: 1, pista: "Revisa las cuatro condiciones. ¿Cuál falta?", explicacion: "Sin variabilidad, quién sobreviva no cambia los rasgos de la población." },

    { id: "wa1", tema: "Darwin y Wallace", tipo: "ordenar", enunciado: "Ordena los hechos.", items: ["Lamarck publica su idea de la herencia de lo adquirido", "Wallace le envía su ensayo a Darwin", "Se leen textos de ambos en la Sociedad Linneana", "Darwin publica El origen de las especies"], pista: "Lamarck es de comienzos de siglo. El libro fue lo último.", explicacion: "1809, 1858 (carta), julio de 1858 (lectura conjunta) y 1859 (el libro)." },
    { id: "wa2", tema: "Darwin y Wallace", tipo: "numero", enunciado: "¿En qué año se publicó El origen de las especies?", respuesta: 1859, tolerancia: 0, pista: "Un año después de la lectura en la Sociedad Linneana.", explicacion: "Se publicó en noviembre de 1859." },
    { id: "wa3", tema: "Darwin y Wallace", tipo: "alternativas", enunciado: "¿Qué aporta a la teoría que Darwin y Wallace llegaran a ella por separado?", opciones: ["Nada, uno se la copió al otro", "La fortalece: dos personas con evidencias distintas llegaron a la misma explicación", "La debilita, porque en ciencia solo puede haber un autor", "Demuestra que no hacían falta evidencias"], correcta: 1, pista: "Si dos detectives que no se hablan acusan al mismo culpable…", explicacion: "Trabajaron con observaciones de lugares distintos y convergieron en el mismo mecanismo." },

    { id: "co1", tema: "Condiciones de la selección", tipo: "unir", enunciado: "Caso Camarones. Une cada condición con lo que ocurrió.", pares: [["Variabilidad", "Algunas personas tenían una variante genética distinta"], ["Presión selectiva", "El agua tenía mucho arsénico"], ["Reproducción diferencial", "Quienes lo eliminaban mejor dejaron más descendencia"], ["Herencia", "Sus hijos recibieron la variante"]], pista: "Parte por la presión: ¿qué estaba dificultando la vida?", explicacion: "Con las cuatro condiciones, la variante protectora se hizo más frecuente a lo largo de generaciones." },
    { id: "co2", tema: "Condiciones de la selección", tipo: "numero", enunciado: "La OMS fija como límite 10 µg/L de arsénico en el agua. Si un río tiene 1.000 µg/L, ¿cuántas veces supera el límite?", respuesta: 100, tolerancia: 0, pista: "¿Cuántas veces cabe el 10 en el 1.000?", explicacion: "1.000 ÷ 10 = 100 veces." },
    { id: "co3", tema: "Condiciones de la selección", tipo: "alternativas", enunciado: "¿Qué problema NO podían resolver Darwin ni Wallace con lo que se sabía en su época?", opciones: ["Si los individuos de una población son distintos entre sí", "De dónde sale la variabilidad y cómo se heredan los rasgos", "Si nacen más individuos de los que sobreviven", "Si existen fósiles de especies extintas"], correcta: 1, pista: "La respuesta llegó con una ciencia que se desarrolló en el siglo XX.", explicacion: "La genética explicó después la herencia y el origen de la variabilidad: mutaciones y recombinación." }
  ],

  botin: {
    resumen: [
      "Una teoría científica es una explicación respaldada por mucha evidencia, puesta a prueba y abierta a revisión.",
      "Darwin se apoyó en ideas de otros: Linneo, Anning, Lyell, Lamarck y Malthus.",
      "Lamarck acertó en que las especies cambian y falló en el cómo: lo adquirido por uso no se hereda.",
      "Darwin y Wallace llegaron por separado a la selección natural y se presentaron juntos en 1858. El origen de las especies es de 1859.",
      "Condiciones de la selección natural: variabilidad, presión selectiva, reproducción diferencial y herencia."
    ],
    tarjetas: [
      { frente: "¿Qué es una teoría científica?", dorso: "Una explicación respaldada por muchas observaciones y pruebas, abierta a revisión." },
      { frente: "¿Qué propuso Lamarck?", dorso: "Que los cambios por uso y desuso se heredan. Hoy no se acepta." },
      { frente: "¿Qué aportó Malthus?", dorso: "Que las poblaciones pueden crecer más que sus recursos: hay competencia." },
      { frente: "¿Quién llegó a la selección natural junto con Darwin?", dorso: "Alfred Russel Wallace, de forma independiente. Presentados en 1858." },
      { frente: "Las 4 condiciones de la selección natural", dorso: "Variabilidad, presión selectiva, reproducción diferencial y herencia." }
    ],
    carta: { nombre: "Alfred Russel Wallace", rareza: "Épica", texto: "Con fiebre, en una isla y con una carta, obligó a Darwin a abrir el cajón.", img: "img/bio-1-5/linneana.jpg" }
  }
};
