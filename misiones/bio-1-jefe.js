window.MISION = {
  id: "bio-1-jefe",
  ramo: "Biología",
  titulo: "El museo robado",
  gancho: {
    img: "img/bio-1-jefe/gancho.jpg",
    pregunta: "Faltan 12 horas para inaugurar el museo y alguien cambió todo de lugar. ¿Puedes rearmar la historia de la vida?",
    texto: "De noche entraron al museo de historia natural. No se llevaron nada: revolvieron todo. El amonite está con las gallinas, falsificaron etiquetas y Lamarck firma la sala de Darwin. La directora te entrega las llaves. Tienes todo lo que aprendiste en la unidad. Se abre a las nueve."
  },

  descubre: [
    {
      titulo: "Sala 1: los fósiles",
      img: "img/bio-1-jefe/fosiles.jpg",
      texto: "Primera pista tirada en el suelo: una macrauquenia sobre la vitrina de un dinosaurio. Recuerda: si las capas de roca no se han alterado, lo de abajo es más antiguo. Y no confundas lo que se ve en un fósil (observación) con lo que se deduce de él (inferencia).",
      dato: "El ladrón escribió en la etiqueta: “corría a 60 km/h”. Pregúntate quién la cronometró."
    },
    {
      titulo: "Sala 2: los esqueletos",
      img: "img/bio-1-jefe/esqueletos.jpg",
      texto: "Colgaron el ala de una libélula junto a la de un murciélago con un cartel: “parientes cercanos”. Antes de aprobarlo, mira adentro. Homólogos: mismo origen y estructura interna. Análogos: misma función, distinto origen. Vestigiales: restos reducidos de estructuras de los antepasados.",
      dato: "La libélula no ha hecho declaraciones."
    },
    {
      titulo: "Sala 3: el laboratorio de ADN",
      img: "img/bio-1-jefe/adn.jpg",
      texto: "Mezclaron los tubos con muestras, pero los secuenciadores siguen encendidos. Menos diferencias en el mismo gen o proteína sugieren un ancestro común más reciente. Con eso puedes rearmar el árbol, donde cada bifurcación es un antepasado compartido.",
      dato: "Un tubo decía “levadura: ningún parentesco con nadie”. Calumnias."
    },
    {
      titulo: "Sala 4: el camarote del Beagle",
      img: "img/bio-1-jefe/beagle.jpg",
      texto: "Desordenaron los dibujos de polillas, pinzones y zorros. La selección natural no hace que un individuo cambie porque lo necesita: actúa sobre diferencias que ya existen. Variabilidad, presión selectiva, reproducción diferencial y herencia, y después de muchas generaciones, adaptación.",
      dato: "En la pizarra alguien escribió: “sobrevive el más fuerte”. Bórralo. Sobrevive el que mejor calza con su ambiente."
    },
    {
      titulo: "Sala 5: la oficina de las teorías",
      img: "img/bio-1-jefe/teorias.jpg",
      texto: "Los retratos están cambiados. Lamarck propuso que se heredan los cambios por uso y desuso. Darwin y Wallace, por separado, propusieron la selección natural y se presentaron juntos en 1858. Una teoría científica se sostiene por su evidencia, venga de quien venga.",
      dato: "El retrato de Wallace estaba detrás de una planta. Otra vez."
    },
    {
      titulo: "Sala 6: la lagartija del final",
      img: "img/bio-1-jefe/anolis.jpg",
      texto: "La última vitrina es un caso real del Caribe. A unas islas llegó un lagarto grande que caza en el suelo a unas lagartijas pequeñas, los Anolis. Las pequeñas empezaron a usar ramas más altas y más delgadas. Cambiar de rama es conducta. Que con las generaciones cambie el largo de sus patas ya es otra historia.",
      dato: "En ramas delgadas, tener patas cortas es una ventaja. Por fin una buena noticia para los de patas cortas."
    }
  ],

  experimenta: {
    titulo: "Reabre el museo",
    instrucciones: "Tres tareas antes de las nueve: ordenar el pasillo principal, devolver cada prueba a su sala y revisar las etiquetas falsas.",
    pasos: [
      {
        tipo: "ordenar",
        titulo: "El pasillo del tiempo",
        texto: "Cuelga estas piezas en orden. Arriba, la más antigua.",
        extremos: ["Más antigua", "Más reciente"],
        items: [
          { nombre: "Amonite del Jurásico" },
          { nombre: "Dinosaurio Arackar" },
          { nombre: "Ballena fósil de Cerro Ballena" },
          { nombre: "Macrauquenia de la edad de hielo" },
          { nombre: "Guanaco que murió el año pasado (ojo: este ni siquiera es fósil)" }
        ]
      },
      {
        tipo: "emparejar",
        titulo: "Cada prueba a su sala",
        texto: "Une cada objeto con el tipo de evidencia que aporta.",
        pares: [
          { a: "Aleta de ballena abierta, con sus dedos", b: "Órganos homólogos" },
          { a: "Ala de libélula junto a ala de cóndor", b: "Órganos análogos" },
          { a: "Pelvis suelta dentro de una ballena", b: "Órganos vestigiales" },
          { a: "Embrión de gallina con cola", b: "Evidencia embriológica" },
          { a: "Citocromo c de ratón y de humano", b: "Evidencia molecular" }
        ],
        porque: "Ninguna sala prueba todo por sí sola. Lo convincente es que todas cuentan la misma historia."
      },
      {
        tipo: "decidir",
        titulo: "Etiquetas falsas",
        texto: "Tres carteles. Decide cuál es la corrección.",
        casos: [
          {
            situacion: "“El delfín y el tiburón se parecen mucho, así que son parientes cercanos.”",
            opciones: [
              { texto: "Es correcta: la forma no engaña.", ok: false, respuesta: "La forma sí engaña. ¿Qué dirían sus huesos y su ADN?" },
              { texto: "Se parecen por convergencia: vivir nadando favoreció la misma silueta por separado.", ok: true, respuesta: "Aprobada. Un delfín es más pariente tuyo que de un tiburón." },
              { texto: "Se parecen porque el delfín desciende del tiburón.", ok: false, respuesta: "Ninguno de los dos es el abuelo del otro." }
            ]
          },
          {
            situacion: "“Las lagartijas necesitaban patas cortas, así que les crecieron patas cortas.”",
            opciones: [
              { texto: "Ya había patas de distinto largo; en ramas delgadas, algunas dejaron más crías.", ok: true, respuesta: "Aprobada. Variabilidad primero, selección después." },
              { texto: "Es correcta: la necesidad produce el rasgo.", ok: false, respuesta: "Eso lo firmaría Lamarck. Un cuerpo no cambia por encargo." },
              { texto: "Es imposible que una población de lagartijas cambie.", ok: false, respuesta: "En islas reales se ha medido esta selección en cosa de un año." }
            ]
          },
          {
            situacion: "“La evolución es solo una teoría, o sea, una opinión.”",
            opciones: [
              { texto: "Es correcta.", ok: false, respuesta: "Revisa qué significa teoría en ciencia." },
              { texto: "No es teoría: es una verdad que jamás se revisará.", ok: false, respuesta: "Nada en ciencia queda cerrado a revisión." },
              { texto: "Es una teoría científica: una explicación respaldada por fósiles, anatomía, embriones y ADN.", ok: true, respuesta: "Aprobada. Se abren las puertas." }
            ]
          }
        ]
      }
    ]
  },

  desafio: [
    { id: "jf1", tema: "Fósiles y tiempo", tipo: "ordenar", enunciado: "Un acantilado sin alteraciones tiene, de abajo hacia arriba: caliza, arcilla, arenisca y grava. Ordena las capas de la más antigua a la más reciente.", items: ["Caliza", "Arcilla", "Arenisca", "Grava"], pista: "¿Cuál tuvo que estar ahí para que las otras se pusieran encima?", explicacion: "Principio de superposición: sin alteraciones, lo de abajo es lo más antiguo." },
    { id: "jf2", tema: "Fósiles y tiempo", tipo: "alternativas", enunciado: "¿Cuál de estas etiquetas para un cráneo fósil es una observación?", opciones: ["Comía plantas", "Vivía en manadas", "Sus muelas son anchas y planas", "Era muy rápido"], correcta: 2, pista: "Solo una se puede comprobar mirando el cráneo.", explicacion: "La forma de las muelas se ve. Las otras tres son inferencias, algunas muy débiles." },
    { id: "jf3", tema: "Fósiles y tiempo", tipo: "alternativas", enunciado: "Se encuentran conchas marinas fósiles a 3.000 metros en la cordillera. ¿Qué se infiere?", opciones: ["Que alguien las subió", "Que esas rocas estuvieron bajo el mar y luego se levantaron", "Que los moluscos escalaban", "Que el mar llega hoy hasta ahí en invierno"], correcta: 1, pista: "¿Qué es más probable que se haya movido: miles de conchas o el terreno?", explicacion: "El fondo marino fue levantado a lo largo de millones de años." },

    { id: "jc1", tema: "Cuerpos y embriones", tipo: "unir", enunciado: "Devuelve cada cartel a su vitrina.", pares: [["Mismo origen, distinta función", "Homólogos"], ["Misma función, distinto origen", "Análogos"], ["Reducido, sin su función original", "Vestigial"]], pista: "Fíjate en dos palabras: origen y función.", explicacion: "Homólogos: origen común. Análogos: función común. Vestigiales: restos de estructuras ancestrales." },
    { id: "jc2", tema: "Cuerpos y embriones", tipo: "alternativas", enunciado: "Encuentras dos animales con alas. ¿Qué dato te serviría más para saber si son alas homólogas?", opciones: ["Cuál vuela más alto", "De qué color son", "De qué está hecha cada ala por dentro y cómo se forma en el embrión", "En qué país viven"], correcta: 2, pista: "La función ya la sabes: ambas vuelan. ¿Qué te falta?", explicacion: "La homología se decide por origen y estructura interna, no por función ni apariencia." },
    { id: "jc3", tema: "Cuerpos y embriones", tipo: "alternativas", enunciado: "¿Qué cartel debe ir junto a los embriones de pez, gallina y ser humano?", opciones: ["“El ser humano pasa por ser un pez adulto”", "“Se parecen en etapas tempranas porque heredaron un desarrollo de un ancestro común”", "“Son idénticos hasta nacer”", "“El parecido es pura casualidad”"], correcta: 1, pista: "Cuidado con la idea de Haeckel.", explicacion: "Las semejanzas tempranas apuntan a un ancestro común; no significan repetir en línea recta a los antepasados." },

    { id: "jd1", tema: "ADN y parentesco", tipo: "numero", enunciado: "La etiqueta del tubo A dice GATTACA. La del tubo B, GACTATA. ¿En cuántas letras se diferencian?", respuesta: 2, tolerancia: 0, pista: "Una sobre otra, posición por posición.", explicacion: "Cambian la tercera (T por C) y la sexta (C por T): 2 diferencias." },
    { id: "jd2", tema: "ADN y parentesco", tipo: "alternativas", enunciado: "En un gen, el zorro culpeo se diferencia del zorro chilla en 5 letras, del puma en 40 y de la gallina en 120. ¿Qué árbol es correcto?", opciones: ["Culpeo y gallina son los más parientes", "Culpeo y chilla comparten el ancestro común más reciente", "Culpeo y puma comparten el ancestro más reciente", "Los cuatro son igual de parientes"], correcta: 1, pista: "Menos diferencias…", explicacion: "La menor cantidad de diferencias corresponde al ancestro común más reciente." },
    { id: "jd3", tema: "ADN y parentesco", tipo: "alternativas", enunciado: "¿Por qué es significativo que moscas y ratones tengan versiones de los mismos genes Hox?", opciones: ["Porque prueba que el ratón desciende de la mosca", "Porque muestra que no hay ADN en los insectos", "Porque se explica si ambos heredaron esos genes de un ancestro común", "Porque significa que tienen el mismo cuerpo"], correcta: 2, pista: "Dos descendientes con la misma herencia particular…", explicacion: "Compartir esos genes del plano corporal es evidencia molecular de ascendencia común." },

    { id: "js1", tema: "Selección natural", tipo: "ordenar", enunciado: "Arma el panel de la sala del Beagle.", items: ["En una población de polillas hay claras y oscuras", "Los troncos se oscurecen y los pájaros ven mejor a las claras", "Las oscuras sobreviven y se reproducen más", "Sus crías heredan el color oscuro", "Tras muchas generaciones, casi todas son oscuras"], pista: "La variabilidad existe antes de la presión.", explicacion: "Variabilidad, presión selectiva, reproducción diferencial, herencia y adaptación." },
    { id: "js2", tema: "Selección natural", tipo: "alternativas", enunciado: "Una población de ratones vive en roca oscura y todos son oscuros. ¿Qué explicación debe ir en la vitrina?", opciones: ["Se fueron tiñendo con la roca", "Decidieron cambiar de color para esconderse", "Los que por herencia eran más oscuros fueron menos cazados y dejaron más crías", "La roca hizo mutar justo los genes que les convenían"], correcta: 2, pista: "Descarta todo lo que suponga intención o un cambio por encargo.", explicacion: "Las mutaciones son al azar; lo que no es azar es cuáles variantes dejan más descendientes en ese ambiente." },
    { id: "js3", tema: "Selección natural", tipo: "numero", enunciado: "En una isla, 20 de cada 100 pinzones tienen pico grueso. Tras varias generaciones de sequía, lo tienen 65 de cada 100. ¿En cuántos puntos porcentuales aumentó?", respuesta: 45, tolerancia: 0, pista: "Compara el porcentaje final con el inicial.", explicacion: "65% − 20% = 45 puntos porcentuales." },

    { id: "jt1", tema: "Teorías y científicos", tipo: "unir", enunciado: "Devuelve cada retrato a su placa.", pares: [["Lamarck", "Herencia de lo adquirido por uso"], ["Wallace", "Selección natural, pensada en el archipiélago malayo"], ["Malthus", "Las poblaciones pueden crecer más que sus recursos"], ["Lyell", "La Tierra cambia por procesos lentos"]], pista: "Parte por el economista.", explicacion: "Cada uno aportó una pieza, o un error productivo, al debate sobre la evolución." },
    { id: "jt2", tema: "Teorías y científicos", tipo: "alternativas", enunciado: "Un visitante dice: “si Lamarck se equivocó, no aportó nada”. ¿Qué le responde el guía?", opciones: ["Que tiene razón, hay que sacar su retrato", "Que Lamarck defendió que las especies cambian, aunque falló en el mecanismo", "Que Lamarck no se equivocó en nada", "Que Lamarck copió a Darwin"], correcta: 1, pista: "Separa el qué del cómo.", explicacion: "Proponer que las especies cambian fue un paso enorme. El mecanismo correcto llegó después." },
    { id: "jt3", tema: "Teorías y científicos", tipo: "alternativas", enunciado: "¿Qué hace más sólida hoy a la teoría de la evolución?", opciones: ["Que la propuso una persona famosa", "Que es antigua", "Que líneas de evidencia independientes, como fósiles, anatomía y ADN, coinciden", "Que no admite ninguna pregunta"], correcta: 2, pista: "Piensa por qué el museo tiene varias salas.", explicacion: "Cuando pruebas de distinto tipo llevan a la misma conclusión, la explicación gana mucha fuerza." },

    { id: "ja1", tema: "El caso Anolis", tipo: "alternativas", enunciado: "Llega a una isla un lagarto que caza en el suelo y, a los meses, los Anolis se ven en ramas más altas y delgadas. ¿Qué es esto, por ahora?", opciones: ["Evolución de sus patas", "Un cambio de conducta, que puede modificar qué rasgos resultan ventajosos", "La aparición de una especie nueva", "Herencia de caracteres adquiridos"], correcta: 1, pista: "En unos meses, ¿han pasado muchas generaciones?", explicacion: "Moverse de rama es conducta. Si ese nuevo ambiente favorece ciertos rasgos heredables, después puede haber evolución." },
    { id: "ja2", tema: "El caso Anolis", tipo: "alternativas", enunciado: "Al cabo de un año, en esas islas sobrevivieron más los Anolis de patas más cortas. ¿Cuál es la explicación por selección natural?", opciones: ["Se les gastaron las patas de tanto trepar", "Entre patas que ya variaban, las cortas daban ventaja en ramas delgadas y se heredaron más", "El lagarto grande les enseñó a tener patas cortas", "Las patas se acortaron para que no sufrieran"], correcta: 1, pista: "Usa: rasgo que ya variaba, ventaja, herencia.", explicacion: "El rasgo ventajoso se vuelve más frecuente porque quienes lo tienen dejan más descendencia." },
    { id: "ja3", tema: "El caso Anolis", tipo: "numero", enunciado: "Supón que, antes de que llegara el depredador, las lagartijas se posaban en ramas de 6 mm en promedio. Tres años después, en ramas de 2 mm. ¿Cuántas veces más delgadas son las nuevas ramas?", respuesta: 3, tolerancia: 0, pista: "No se pregunta cuántos milímetros menos, sino cuántas veces.", explicacion: "6 ÷ 2 = 3: las ramas que usan ahora son tres veces más delgadas. (Cifras de ejemplo.)" }
  ],

  botin: {
    resumen: [
      "Los fósiles muestran que la vida ha cambiado, y los estratos permiten ordenar esos cambios en el tiempo.",
      "Homologías, órganos vestigiales y embriones apuntan a ancestros comunes; las analogías, a convergencia.",
      "El ADN y las proteínas permiten medir parentescos y armar árboles filogenéticos.",
      "La selección natural actúa sobre diferencias heredables que ya existen: nadie cambia por encargo.",
      "La teoría de la evolución es sólida porque evidencias independientes cuentan la misma historia."
    ],
    tarjetas: [
      { frente: "Nombra cuatro evidencias de la evolución", dorso: "Fósiles, anatomía comparada, embriología y evidencia molecular (ADN y proteínas)." },
      { frente: "Delfín y tiburón se parecen. ¿Por qué?", dorso: "Por convergencia evolutiva: ambientes similares, orígenes distintos." },
      { frente: "¿Cambia un animal porque lo necesita?", dorso: "No. La selección actúa sobre variantes heredables que ya existen." },
      { frente: "¿Qué pasó con los Anolis?", dorso: "Un depredador los llevó a ramas delgadas, y ahí pasaron a ser ventajosas las patas más cortas." },
      { frente: "¿Por qué es sólida la teoría de la evolución?", dorso: "Porque evidencias de distinto tipo coinciden." }
    ],
    carta: { nombre: "Anolis", rareza: "Legendaria", texto: "Le llegó un depredador, se fue a las ramas y terminó dándoles una clase de selección natural a los humanos.", img: "img/bio-1-jefe/anolis.jpg" }
  }
};
