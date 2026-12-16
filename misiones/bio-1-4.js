window.MISION = {
  id: "bio-1-4",
  ramo: "Biología",
  titulo: "Darwin en Chile",

  gancho: {
    img: "img/gancho.jpg",
    pregunta: "¿Cómo un viaje por Chile ayudó a explicar por qué cambian los seres vivos?",
    texto: "En 1832 llegó a nuestras costas un naturalista de 23 años: Charles Darwin. Recorrió canales australes, sufrió un megaterremoto en 1835 y subió los Andes. Esas pistas, junto con lo que observó después, lo llevaron a responder una pregunta gigante: ¿cómo se adaptan las especies sin que nadie las diseñe?"
  },

  descubre: [
    {
      titulo: "Un joven naturalista en Chile (1832-1835)",
      img: "img/beagle.jpg",
      texto: "El HMS Beagle zarpó de Inglaterra en 1831 para cartografiar Sudamérica. Entre 1832 y 1835, Darwin exploró Tierra del Fuego, Chiloé, Valdivia, Concepción, Valparaíso y el norte chileno. Anotó la enorme variedad de especies actuales y fósiles, preguntándose si las especies podían cambiar con el tiempo.",
      dato: "En 1834, en la isla San Pedro (Chiloé), Darwin recolectó el primer ejemplar científico del zorro chilote."
    },
    {
      titulo: "La Tierra cambia: terremoto de 1835",
      img: "img/terremoto.jpg",
      texto: "El 20 de febrero de 1835, un gran terremoto sacudió Concepción. Darwin vio la ciudad en ruinas. En la isla Santa María, el capitán FitzRoy halló choritos pegados a rocas que habían quedado sobre el mar. En marzo, Darwin encontró fósiles marinos en plena cordillera de los Andes: el planeta cambia lento durante millones de años.",
      dato: "Las ideas del geólogo Charles Lyell mostraron a Darwin que pequeños cambios acumulados producen transformaciones enormes."
    },
    {
      titulo: "Picos y comida en las Galápagos",
      img: "img/pinzones.jpg",
      texto: "Tras dejar Chile en 1835, Darwin visitó las islas Galápagos. Allí recolectó aves que en Inglaterra resultaron ser pinzones emparentados. Después se entendió la clave: picos gruesos para semillas duras, finos para insectos y largos para cactus, todos descendientes de un ancestro común.",
      dato: "Al volver a Inglaterra, el ornitólogo John Gould confirmó que eran especies distintas emparentadas entre sí."
    },
    {
      titulo: "Variabilidad y herencia: la materia prima",
      img: "img/variedad.jpg",
      texto: "Dentro de cualquier población existen diferencias naturales entre individuos (tamaño, color, forma). Igual que los criadores eligen vacas lecheras para reproducirlas (selección artificial), en la naturaleza esa variedad es la materia prima. Pero para que haya evolución, el rasgo debe heredarse a las crías.",
      dato: "Darwin no conocía el ADN; en el siglo XX se descubrió que mutaciones y recombinación generan esa variedad."
    },
    {
      titulo: "Sobreproducción y lucha por la existencia",
      img: "img/sobreproduccion.jpg",
      texto: "Inspirado en el economista Thomas Malthus, tanto Darwin como Alfred Russel Wallace notaron algo clave: las especies producen más crías de las que el ambiente puede alimentar. Eso genera una lucha por la existencia: competir por comida, escapar de depredadores o resistir sequías y heladas.",
      dato: "Wallace llegó de forma independiente a la misma teoría en 1858, lo que apuró a Darwin a publicar en 1859."
    },
    {
      titulo: "Supervivencia diferencial (¡no es Lamarck!)",
      img: "img/supervivencia.jpg",
      texto: "En la lucha por sobrevivir, el ambiente actúa como filtro: quienes nacen con rasgos heredables favorables sobreviven y se reproducen más que otros. Así aumenta ese rasgo en la población. Ojo: los individuos no cambian por querer adaptarse ni heredan músculos o esfuerzos de su vida (como creía Lamarck)."
    },
    {
      titulo: "Polillas y melanismo: selección en vivo",
      img: "img/polillas.jpg",
      texto: "En Inglaterra existían polillas del abedul claras y otras oscuras (melánicas). Antes de las fábricas, los troncos tenían líquenes claros y las claras se camuflaban mejor. Cuando el hollín oscureció las cortezas, las aves cazaron más polillas claras y las oscuras sobrevivieron y se reprodujeron mucho más.",
      dato: "Al bajar la contaminación en el siglo XX y limpiarse los troncos, las polillas claras volvieron a ser mayoría."
    }
  ],

  experimenta: {
    sim: "polillas",
    titulo: "Ponte en el pico del depredador",
    instrucciones: "Maneja el nivel de contaminación del bosque y haz clic sobre las polillas que logres ver durante 30 segundos. Prueba primero un tronco limpio y luego uno lleno de hollín, observando al menos 5 generaciones en el gráfico."
  },

  desafio: [
    // TEMA 1: Viaje de Darwin y Chile
    {
      id: "q1-1",
      tema: "Viaje de Darwin y Chile",
      tipo: "alternativas",
      enunciado: "Tras el terremoto de Concepción (20 de febrero de 1835), la expedición halló choritos adheridos a rocas levantadas sobre el mar y luego Darwin encontró fósiles marinos en los Andes. ¿Qué idea clave apoyaron estas observaciones?",
      opciones: [
        "La Tierra cambia gradualmente durante millones de años.",
        "Los terremotos crean especies marinas nuevas en la cordillera andina.",
        "Los animales cambian su cuerpo en días tras una catástrofe natural.",
        "El nivel de todos los océanos subió hasta cubrir Sudamérica hace siglos."
      ],
      correcta: 0,
      pista: "Piensa en la relación entre lo que vio en la costa de Concepción y los fósiles en lo alto de la cordillera.",
      explicacion: "Esos hallazgos confirmaron que los alzamientos graduales acumulados durante muchísimo tiempo transforman el relieve terrestre. Las otras ideas fallan porque los terremotos no crean especies, los animales no mutan en días por un sismo y no fue el mar el que subió sino la cordillera."
    },
    {
      id: "q1-2",
      tema: "Viaje de Darwin y Chile",
      tipo: "numero",
      enunciado: "Darwin presenció en Chile un megaterremoto que levantó la costa de Concepción el 20 de febrero de un año clave de su viaje (1832-1835). Escribe ese año.",
      respuesta: 1835,
      tolerancia: 0,
      pista: "Fue el último año de su estadía en territorio chileno, antes de seguir hacia Perú y Galápagos.",
      explicacion: "El terremoto de Concepción ocurrió el 20 de febrero de 1835. Darwin estaba en Valdivia cuando tembló y luego inspeccionó los daños y el levantamiento costero en Concepción y Talcahuano."
    },
    {
      id: "q1-3",
      tema: "Viaje de Darwin y Chile",
      tipo: "unir",
      enunciado: "Une cada observación del viaje de Darwin con la pista evolutiva o geológica que aportó.",
      pares: [
        ["Fósiles marinos en los Andes", "El relieve cambia en millones de años"],
        ["Terremoto de Concepción (1835)", "Pequeños alzamientos suman grandes cambios"],
        ["Pinzones con picos distintos", "Adaptación a la comida de cada isla"],
        ["Fósiles de gliptodontes", "Parentesco con armadillos actuales"]
      ],
      pista: "Relaciona los fenómenos de rocas con el tiempo geológico, y los seres vivos con su ambiente o ancestros.",
      explicacion: "Los fósiles marinos andinos y el sismo de 1835 mostraron una Tierra antigua y cambiante; los gliptodontes sugirieron cambios de linajes en el tiempo y los pinzones mostraron picos ajustados a distintos alimentos."
    },

    // TEMA 2: Variabilidad y herencia
    {
      id: "q2-1",
      tema: "Variabilidad y herencia",
      tipo: "alternativas",
      enunciado: "En un cerro seco de Chile central, un espino crece el doble que otros solo porque cayó justo sobre una filtración de agua, no por sus genes. ¿Puede la selección natural hacer que sus crías hereden ese tamaño gigante?",
      opciones: [
        "No, porque esa diferencia no es heredable hacia la descendencia.",
        "Sí, porque cualquier planta grande transmite su altura a las semillas.",
        "Sí, porque el ambiente obliga a todas las semillas a crecer más.",
        "No, porque las plantas nativas jamás presentan variabilidad natural."
      ],
      correcta: 0,
      pista: "Recuerda la condición indispensable que Darwin aprendió observando a los criadores.",
      explicacion: "La selección natural solo actúa sobre variaciones heredables. Como la mayor altura vino de un accidente ambiental (más agua) y no de los genes, no se transmite a las crías. Las otras opciones confunden rasgos ambientales con herencia o niegan la variedad en plantas."
    },
    {
      id: "q2-2",
      tema: "Variabilidad y herencia",
      tipo: "alternativas",
      enunciado: "Darwin comparó la crianza de vacas lecheras (selección artificial) con lo que ocurre en los ecosistemas (selección natural). ¿Cuál es la principal diferencia entre ambos procesos?",
      opciones: [
        "En la artificial el filtro lo ponen personas; en la natural, el ambiente.",
        "En la artificial se heredan rasgos; en la natural no existe herencia.",
        "En la artificial hay variedad previa; en la natural todos nacen iguales.",
        "En la natural los cambios ocurren en una generación; en la otra tardan más."
      ],
      correcta: 0,
      pista: "Fíjate en quién o qué determina qué individuos dejan más crías en cada caso.",
      explicacion: "En ambos procesos hay variabilidad heredable y reproducción diferencial, pero en la selección artificial el agente selectivo son los criadores humanos, mientras que en la selección natural lo es el ambiente. Las demás opciones niegan falsamente la herencia o la variedad en la naturaleza."
    },
    {
      id: "q2-3",
      tema: "Variabilidad y herencia",
      tipo: "alternativas",
      enunciado: "Darwin no pudo explicar de dónde salían las diferencias entre hermanos ni cómo pasaban de padres a hijos. ¿Qué aportó la genética del siglo XX a su teoría?",
      opciones: [
        "Mutaciones y recombinación explican cómo surge la variedad heredable.",
        "Las necesidades diarias modifican el ADN justo en la dirección más útil.",
        "El aprendizaje durante la vida se copia directamente en los óvulos.",
        "Todas las crías nacen idénticas salvo que sufran un terremoto."
      ],
      correcta: 0,
      pista: "Piensa en procesos celulares aleatorios que mezclan o cambian la información del ADN.",
      explicacion: "La genética mostró que las mutaciones al azar y la recombinación sexual producen variabilidad heredable. El ambiente no dicta mutaciones útiles a pedido ni copia aprendizajes al ADN, y las crías no nacen genéticamente idénticas."
    },

    // TEMA 3: Sobreproducción y lucha
    {
      id: "q3-1",
      tema: "Sobreproducción y lucha",
      tipo: "alternativas",
      enunciado: "Un pejerrey chileno puede poner cientos de huevos por temporada, pero la cantidad de adultos en el río se mantiene casi estable año tras año. ¿Qué principio evolutivo explica esto?",
      opciones: [
        "Nacen más crías de las que los recursos logran mantener.",
        "Los peces adultos dejan de reproducirse apenas se llena el río.",
        "Cada huevo decide no nacer si detecta falta de alimento.",
        "Los depredadores solo cazan a los individuos mejor camuflados."
      ],
      correcta: 0,
      pista: "Relaciona la idea de Thomas Malthus con la cantidad de crías frente al alimento disponible.",
      explicacion: "Hay sobreproducción de descendencia frente a recursos limitados (comida, refugio), por lo que solo una fracción sobrevive hasta reproducirse. Los huevos no deciden detener su desarrollo y los depredadores no cazan preferentemente a los mejor camuflados."
    },
    {
      id: "q3-2",
      tema: "Sobreproducción y lucha",
      tipo: "ordenar",
      enunciado: "Ordena la secuencia que conecta las ideas de Malthus con el cambio evolutivo de una población.",
      items: [
        "Nacen más descendientes de los que el entorno puede sostener.",
        "Los individuos compiten por alimento, agua, refugio o pareja.",
        "Sobreviven y se reproducen más quienes portan rasgos favorables.",
        "Los rasgos heredables ventajosos aumentan en la generación siguiente."
      ],
      pista: "Parte desde la cantidad de crías que nacen hasta el cambio en la próxima generación.",
      explicacion: "Primero ocurre la sobreproducción; luego la escasez de recursos genera lucha por la existencia; eso provoca reproducción diferencial de los mejor adaptados y, por herencia, sus rasgos se vuelven más frecuentes."
    },
    {
      id: "q3-3",
      tema: "Sobreproducción y lucha",
      tipo: "alternativas",
      enunciado: "Cuando en biología se habla de 'lucha por la existencia' en una población de cactus del norte de Chile, ¿a qué se refiere exactamente?",
      opciones: [
        "Enfrentar escasez de agua, clima extremo y herbívoros del entorno.",
        "Combates físicos violentos entre las ramas de los cactus vecinos.",
        "Esfuerzo voluntario de cada cactus por fabricar espinas más largas.",
        "Ataques directos de plantas nativas contra insectos polinizadores."
      ],
      correcta: 0,
      pista: "Las plantas no pelean a golpes; piensa en qué les cuesta conseguir en el desierto.",
      explicacion: "La 'lucha por la existencia' es una metáfora amplia: incluye competir por agua, luz o nutrientes y resistir presiones del ambiente como la sequía o los herbívoros. No significa peleas físicas ni esfuerzos conscientes por cambiar."
    },

    // TEMA 4: Supervivencia diferencial
    {
      id: "q4-1",
      tema: "Supervivencia diferencial",
      tipo: "unir",
      enunciado: "Conecta cada condición de la selección natural con su papel exacto en la evolución de una especie.",
      pares: [
        ["Variabilidad", "Aporta diferencias previas en la población"],
        ["Presión selectiva", "Factor ambiental que filtra quién sobrevive"],
        ["Reproducción diferencial", "Unos individuos dejan más crías que otros"],
        ["Herencia", "Transmite rasgos ventajosos a la descendencia"]
      ],
      pista: "Distingue entre tener diferencias, qué las pone a prueba, quién deja más hijos y cómo pasan a la siguiente generación.",
      explicacion: "Para que opere la selección natural deben coexistir las cuatro piezas: variedad previa, una presión del entorno, reproducción diferencial y herencia hacia las crías. Si falta cualquiera, el rasgo no evoluciona en la población."
    },
    {
      id: "q4-2",
      tema: "Supervivencia diferencial",
      tipo: "alternativas",
      enunciado: "En un islote patagónico muy ventoso, mueren muchos insectos de alas largas arrastrados al mar, mientras los de alas cortas permanecen en el suelo y se reproducen. ¿Qué ocurrirá tras muchas generaciones?",
      opciones: [
        "Subirá la proporción de insectos con alas cortas heredables.",
        "Los insectos de alas largas encogerán sus alas por fuerza del viento.",
        "El viento disminuirá para evitar la extinción de la población.",
        "Todos los insectos perderán sus alas en una sola temporada."
      ],
      correcta: 0,
      pista: "Pregúntate quiénes están dejando más descendientes en cada generación.",
      explicacion: "Quienes portan el rasgo de alas cortas sobreviven más al viento y transmiten esos genes, elevando su frecuencia generación tras generación. El viento no encoge alas heredables ni desaparece, y el cambio poblacional es gradual."
    },
    {
      id: "q4-3",
      tema: "Supervivencia diferencial",
      tipo: "alternativas",
      enunciado: "A veces se malinterpreta 'supervivencia del más apto' como 'gana el más grande y fuerte'. En una sequía prolongada, un arbusto pequeño y de raíces profundas sobrevive más que un árbol enorme. ¿Por qué es 'más apto'?",
      opciones: [
        "Sus rasgos le permiten sobrevivir y reproducirse en ese ambiente.",
        "Su tamaño reducido lo hace físicamente invencible ante depredadores.",
        "Es un organismo mucho más complejo y rápido para crecer.",
        "Puede vivir sin agua en cualquier ecosistema del planeta."
      ],
      correcta: 0,
      pista: "La 'aptitud' biológica siempre depende del ambiente concreto y del éxito reproductivo.",
      explicacion: "En evolución, ser 'apto' no significa fuerza física ni complejidad, sino ajustar mejor al ambiente local para sobrevivir y dejar descendencia. En otro hábitat húmedo, ese mismo arbusto podría quedar en desventaja."
    },

    // TEMA 5: Selección natural vs. Lamarck
    {
      id: "q5-1",
      tema: "Selección natural vs. Lamarck",
      tipo: "ordenar",
      enunciado: "Ordena cómo la selección natural (y NO Lamarck) explica que una población de bacterias se vuelva resistente a un antibiótico.",
      items: [
        "Antes del remedio ya existen bacterias con resistencia genética.",
        "El antibiótico elimina casi todas las bacterias sin resistencia.",
        "Las bacterias resistentes sobreviven y se multiplican más rápido.",
        "La nueva población queda formada casi solo por resistentes."
      ],
      pista: "En la explicación darwiniana, la variación aparece antes de aplicar el antibiótico.",
      explicacion: "El antibiótico no 'enseña' ni muta a propósito a las bacterias: selecciona variantes resistentes que ya existían al azar. Al morir las sensibles, las resistentes dejan más descendencia y dominan la población."
    },
    {
      id: "q5-2",
      tema: "Selección natural vs. Lamarck",
      tipo: "alternativas",
      enunciado: "Dos compañeros explican por qué ciertos peces de cavernas oscuras tienen ojos reducidos. ¿Cuál explicación sigue la teoría de la selección natural?",
      opciones: [
        "Peces con ojos menores ahorraron energía y dejaron más crías.",
        "Al no usarlos en lo oscuro, se atrofiaron y heredaron eso.",
        "Los peces quisieron ver menos para adaptarse rápido a la cueva.",
        "La oscuridad modificó de golpe los genes oculares de todo el cardumen."
      ],
      correcta: 0,
      pista: "Descarta las ideas de 'uso y desuso', voluntad del animal o cambios dirigidos por el entorno.",
      explicacion: "En cuevas sin luz, ver no sirve y fabricar ojos cuesta energía; los individuos que nacieron con variantes de ojos reducidos tuvieron ventaja y dejaron más crías. 'Atrofiarse por no usar y heredarlo' es el error clásico de Lamarck."
    },
    {
      id: "q5-3",
      tema: "Selección natural vs. Lamarck",
      tipo: "alternativas",
      enunciado: "¿Por qué la ciencia actual descarta el mecanismo de Lamarck ('herencia de caracteres adquiridos') como explicación general de la evolución?",
      opciones: [
        "Cambios por uso o esfuerzo en vida no alteran los genes heredables.",
        "Los organismos nunca sufren ningún cambio físico durante su vida.",
        "Solo los animales domésticos pueden heredar rasgos de sus padres.",
        "Las especies cambian en una única generación cuando cambia todo el clima."
      ],
      correcta: 0,
      pista: "Piensa si entrenar mucho los músculos cambia la información genética de tus gametos.",
      explicacion: "Aunque los individuos cambien durante su vida (por ejercicio, alimentación o accidentes), eso no altera el ADN de sus gametos ni se hereda. Las otras opciones son falsas porque sí cambiamos en vida y todos los seres vivos heredan genes."
    },

    // TEMA 6: Polillas y melanismo
    {
      id: "q6-1",
      tema: "Polillas y melanismo",
      tipo: "alternativas",
      enunciado: "Durante la Revolución Industrial en Inglaterra, los troncos se cubrieron de hollín oscuro y las polillas del abedul oscuras pasaron de ser raras a ser mayoría. ¿Qué produjo ese cambio?",
      opciones: [
        "Las aves vieron y cazaron más fácilmente a las polillas claras.",
        "El humo de las fábricas tiñó de negro las alas de las polillas claras.",
        "Las polillas cambiaron su color por voluntad para ocultarse.",
        "El hollín provocó la misma mutación oscura en todas las larvas."
      ],
      correcta: 0,
      pista: "Recuerda el papel de los pájaros depredadores y de la variedad que ya existía antes del humo.",
      explicacion: "El hollín no creó a las polillas oscuras: surgieron por una mutación al azar (se estima hacia 1819) y la selección las hizo comunes. Con los troncos oscurecidos, las claras resaltaban más y eran devoradas por las aves, mientras las oscuras sobrevivían y dejaban más crías. El hollín no tiñó alas heredables ni dirigió mutaciones."
    },
    {
      id: "q6-2",
      tema: "Polillas y melanismo",
      tipo: "numero",
      enunciado: "En un bosque oscurecido por hollín, después de la caza de las aves sobrevivieron 15 polillas claras y 60 polillas oscuras. ¿Qué porcentaje de las polillas sobrevivientes son oscuras?",
      respuesta: 80,
      tolerancia: 0,
      pista: "Suma primero el total de sobrevivientes (15 + 60) y luego calcula qué porcentaje representa 60 de ese total.",
      explicacion: "El total de sobrevivientes es 15 + 60 = 75 polillas. Luego, 60 / 75 = 0,80, es decir, un 80% de polillas oscuras. Eso muestra cómo la depredación selectiva dispara la proporción del rasgo mejor camuflado."
    },
    {
      id: "q6-3",
      tema: "Polillas y melanismo",
      tipo: "alternativas",
      enunciado: "Décadas más tarde bajó la contaminación en Inglaterra y volvieron a crecer líquenes claros sobre los troncos. ¿Qué ocurrió con la población de polillas del abedul?",
      opciones: [
        "Las claras volvieron a camuflarse mejor y subieron en proporción.",
        "Las oscuras se extinguieron de inmediato en todo el continente.",
        "El aire limpio blanqueó las escamas de cada polilla oscura adulta.",
        "La selección natural dejó de actuar al desaparecer la polución."
      ],
      correcta: 0,
      pista: "Invierte lo que pasó cuando los troncos estaban negros: ¿quién resalta ahora ante las aves?",
      explicacion: "Al recuperarse los líquenes claros, las polillas oscuras quedaron más visibles para las aves y las claras recuperaron ventaja de supervivencia. La selección natural sigue operando siempre según el ambiente del momento, no desaparece ni blanquea adultos."
    }
  ],

  botin: {
    resumen: [
      "Entre 1832 y 1835 Darwin recorrió Chile y vio en el terremoto de 1835 y en fósiles andinos pruebas de que la Tierra cambia lentamente.",
      "La selección natural requiere variabilidad previa en la población y que esos rasgos sean heredables.",
      "Las especies producen más crías de las que los recursos sostienen, generando una lucha por la existencia.",
      "Quienes portan rasgos favorables para su ambiente sobreviven y dejan más crías (supervivencia diferencial); no se heredan esfuerzos de la vida (Lamarck).",
      "En las polillas del abedul, cambiar el color del tronco cambió qué variante evitaba mejor a las aves depredadoras."
    ],
    tarjetas: [
      {
        frente: "Terremoto de Concepción (20 feb 1835)",
        dorso: "Darwin observó el alzamiento de la costa y conectó esto con fósiles marinos en los Andes: pequeños cambios geológicos acumulados explican grandes transformaciones."
      },
      {
        frente: "Variabilidad y herencia",
        dorso: "Sin diferencias heredables entre individuos, la selección natural no puede cambiar una población. Hoy sabemos que surgen por mutaciones y recombinación."
      },
      {
        frente: "Sobreproducción (influencia de Malthus)",
        dorso: "Nacen más descendientes de los que el alimento y el refugio soportan, lo que provoca competencia y presiones de supervivencia."
      },
      {
        frente: "Supervivencia y reproducción diferencial",
        dorso: "El ambiente filtra: individuos con rasgos ventajosos en ese lugar tienen más éxito al sobrevivir y dejan más crías."
      },
      {
        frente: "Error de Lamarck",
        dorso: "Pensar que un individuo cambia por esfuerzo o necesidad y hereda ese cambio. La evolución ocurre por selección sobre variedad preexistente, no por esfuerzo."
      },
      {
        frente: "Melanismo industrial en polillas",
        dorso: "Con troncos claros, sobreviven más las claras; con troncos con hollín, sobreviven más las oscuras porque escapan mejor de las aves."
      }
    ],
    carta: {
      nombre: "Zorro de Darwin",
      rareza: "Legendaria",
      texto: "Especie endémica de Chile (Lycalopex fulvipes). Darwin recolectó su primer ejemplar en Chiloé en diciembre de 1834; hoy habita principalmente bosques de Chiloé y Nahuelbuta.",
      img: "img/carta.jpg"
    }
  }
};
