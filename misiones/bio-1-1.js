window.MISION = {
  id: "bio-1-1",
  ramo: "Biología",
  titulo: "El camello de tres dedos",

  gancho: {
    img: "img/bio-1-1/gancho.jpg",
    pregunta: "¿Qué hace el esqueleto de un “camello” con tres dedos en el desierto más seco del mundo?",
    texto: "En 2019, unos trabajos para levantar torres de alta tensión cerca de Calama se toparon con huesos enormes. No eran de camello, ni de caballo, ni de guanaco. Su dueña llevaba miles de años muerta y no queda ninguna viva. Eres parte del equipo que debe descubrir quién era."
  },

  descubre: [
    {
      titulo: "Sospechosa: la macrauquenia",
      img: "img/bio-1-1/macrauquenia.jpg",
      texto: "Macrauchenia patachonica: unos 3 metros de largo, cerca de una tonelada, cuello de camélido y patas con tres dedos. Sus orificios nasales estaban muy atrás en el cráneo, por eso muchos científicos creen que tuvo una trompa corta. Vivió en Sudamérica hasta fines de la última edad de hielo, hace unos 12.000 años.",
      dato: "Darwin desenterró huesos de este animal en la Patagonia argentina en 1834, durante el viaje del Beagle. Ni él sabía qué era."
    },
    {
      titulo: "¿Cómo un animal se vuelve piedra?",
      img: "img/bio-1-1/fosilizacion.jpg",
      texto: "Un fósil es cualquier resto o huella de un ser vivo de épocas geológicas pasadas. Lo más común: el animal muere, el barro o la arena lo cubren rápido, lo blando se pudre y, en muchísimo tiempo, los minerales reemplazan poco a poco el hueso. Al final queda una copia de piedra.",
      dato: "Fosilizar es rarísimo. La gran mayoría de los seres vivos que han existido no dejó ningún fósil."
    },
    {
      titulo: "Tres formas de dejar una pista",
      img: "img/bio-1-1/tipos.jpg",
      texto: "Petrificación: los minerales reemplazan los tejidos duros, como huesos o troncos. Molde: el cuerpo desaparece, pero su forma queda marcada en la roca. Inclusión: el organismo queda atrapado dentro de algo, como resina (ámbar) o hielo, y se conserva casi entero.",
      dato: "En Siberia se han encontrado crías de mamut congeladas con piel, pelo y trompa."
    },
    {
      titulo: "La Tierra guarda el orden",
      img: "img/bio-1-1/estratos.jpg",
      texto: "Los sedimentos se acumulan en capas llamadas estratos, una sobre otra. Si nada las ha dado vuelta, la capa de abajo es la más antigua y la de arriba la más reciente. Así, un fósil enterrado más profundo suele ser más viejo. Es el principio de superposición.",
      dato: "Lo formuló Nicolás Steno en 1669. Funciona igual que tu montón de ropa sucia: lo del lunes está abajo."
    },
    {
      titulo: "Un gigante antes de la macrauquenia",
      img: "img/bio-1-1/arackar.jpg",
      texto: "Al sur de Copiapó se hallaron huesos de Arackar licanantay, un dinosaurio herbívoro de cuello largo y unos 6,3 metros. Vivió hace entre 80 y 66 millones de años. La macrauquenia murió hace unos 12.000 años: entre ambos hay más de 65 millones de años. Nunca se vieron.",
      dato: "Su nombre viene del kunza, la lengua del pueblo atacameño, y significa “huesos atacameños”."
    },
    {
      titulo: "Observar no es lo mismo que inferir",
      img: "img/bio-1-1/huellas.jpg",
      texto: "En Laetoli, Tanzania, el equipo de Mary Leakey halló pisadas marcadas en ceniza volcánica hace unos 3,6 millones de años. “Hay huellas con talón y dedos” es una observación: se ve. “Quien las hizo caminaba erguido” es una inferencia: se deduce de la evidencia. La paleontología trabaja con ambas.",
      dato: "Con los fósiles también se infiere el ambiente: un animal de una tonelada que comía plantas indica que donde hoy hay desierto hubo agua y vegetación."
    },
    {
      titulo: "Entonces, ¿qué es evolucionar?",
      img: "img/bio-1-1/evolucion.jpg",
      texto: "Los fósiles muestran que antes vivían especies que hoy no existen, y que las de hoy no estaban. Evolución biológica es el cambio, continuo y gradual, en los rasgos heredables de las poblaciones a lo largo de muchas generaciones. Ojo: un individuo no evoluciona durante su vida. Evolucionan las poblaciones.",
      dato: "Lamarck (1809) creyó que lo que un animal ejercitaba en vida pasaba a sus crías. Acertó en que las especies cambian; se equivocó en cómo."
    }
  ],

  experimenta: {
    titulo: "Excavación en Atacama",
    instrucciones: "Excava capa por capa desde la superficie y lee cada fósil. Después te tocará ordenarlos en la línea del tiempo. (Es un modelo: en la realidad estos fósiles aparecen en lugares distintos del norte de Chile.)",
    pasos: [
      {
        tipo: "explorar",
        titulo: "Saca los cuatro fósiles",
        texto: "Toca cada capa hasta despejarla. Solo puedes bajar cuando termines la de arriba.",
        estratos: true,
        items: [
          { capa: "Arena y grava", nombre: "Huesos de macrauquenia", img: "img/bio-1-1/fosil-macrauquenia.jpg", texto: "Una pata con tres dedos. Edad de hielo: miles a decenas de miles de años." },
          { capa: "Arenisca marina", nombre: "Esqueleto de ballena", img: "img/bio-1-1/fosil-ballena.jpg", texto: "¡Esto fue fondo de mar! Como en Cerro Ballena, junto a Caldera: entre 6 y 9 millones de años." },
          { capa: "Roca rojiza", nombre: "Vértebras de Arackar", img: "img/bio-1-1/fosil-arackar.jpg", texto: "Un dinosaurio de cuello largo. Cretácico: entre 66 y 80 millones de años." },
          { capa: "Caliza gris", nombre: "Amonite", img: "img/bio-1-1/fosil-amonite.jpg", texto: "Un molusco marino con concha en espiral, pariente de pulpos y calamares. Jurásico: unos 160 millones de años." }
        ]
      },
      {
        tipo: "ordenar",
        titulo: "Arma la línea del tiempo",
        texto: "Sin mirar las edades: usa lo que viste al excavar. Pon arriba el más antiguo.",
        extremos: ["Más antiguo", "Más reciente"],
        items: [
          { nombre: "Amonite", img: "img/bio-1-1/fosil-amonite.jpg" },
          { nombre: "Vértebras de Arackar", img: "img/bio-1-1/fosil-arackar.jpg" },
          { nombre: "Esqueleto de ballena", img: "img/bio-1-1/fosil-ballena.jpg" },
          { nombre: "Huesos de macrauquenia", img: "img/bio-1-1/fosil-macrauquenia.jpg" }
        ]
      },
      {
        tipo: "decidir",
        titulo: "Informe para el museo",
        texto: "La directora revisará tu informe. Solo acepta conclusiones que la evidencia permita.",
        casos: [
          {
            situacion: "Encontraste una ballena fósil en pleno desierto. ¿Qué escribes?",
            img: "img/bio-1-1/fosil-ballena.jpg",
            opciones: [
              { texto: "Ese lugar estuvo alguna vez bajo el mar.", ok: true, respuesta: "Eso. Es una inferencia sólida: el terreno cambió a lo largo de millones de años." },
              { texto: "Las ballenas antes caminaban por el desierto.", ok: false, respuesta: "Piensa qué es más probable: ¿se movió la ballena o cambió el lugar?" },
              { texto: "Alguien llevó la ballena hasta ahí.", ok: false, respuesta: "No hay ninguna evidencia de eso, y la roca que la rodea es marina." }
            ]
          },
          {
            situacion: "Debes elegir la frase que es una observación, no una inferencia.",
            img: "img/bio-1-1/fosil-macrauquenia.jpg",
            opciones: [
              { texto: "Este animal corría rápido.", ok: false, respuesta: "Nadie lo vio correr. Eso se deduce de sus patas." },
              { texto: "Esta pata termina en tres dedos.", ok: true, respuesta: "Exacto. Lo puedes ver y contar directamente en el fósil." },
              { texto: "Este animal tenía trompa.", ok: false, respuesta: "Es una inferencia a partir de dónde están los orificios nasales. La trompa no se conservó." }
            ]
          }
        ]
      }
    ]
  },

  desafio: [
    { id: "ev1", tema: "Qué es evolucionar", tipo: "alternativas", enunciado: "¿Cuál de estas situaciones es un ejemplo de evolución biológica?", opciones: ["Una oruga se transforma en mariposa", "Tras muchas generaciones, aumenta en una población la proporción de guanacos con pelaje más denso", "Un futbolista desarrolla piernas muy fuertes entrenando", "Un zorro aprende a abrir basureros"], correcta: 1, pista: "Fíjate en quién cambia: ¿un individuo en su vida o una población a lo largo de generaciones?", explicacion: "Evolución es el cambio en rasgos heredables de una población a lo largo de generaciones. Metamorfosis, entrenamiento y aprendizaje ocurren dentro de la vida de un individuo." },
    { id: "ev2", tema: "Qué es evolucionar", tipo: "alternativas", enunciado: "Lamarck habría dicho que los hijos de un herrero nacen con brazos fuertes. ¿Por qué hoy no aceptamos esa idea?", opciones: ["Porque las especies nunca cambian", "Porque los herreros no tienen hijos fuertes", "Porque lo que se desarrolla con el uso durante la vida no se hereda", "Porque los músculos no sirven para sobrevivir"], correcta: 2, pista: "Lamarck acertó en que las especies cambian. ¿Qué parte de su explicación falla?", explicacion: "Ejercitar un músculo no cambia la información genética que reciben los hijos. Se heredan rasgos genéticos, no lo entrenado en vida." },
    { id: "ev3", tema: "Qué es evolucionar", tipo: "unir", enunciado: "Une cada caso con lo que es.", pares: [["Una lagartija oscurece su piel cuando hace frío", "Ajuste de un individuo"], ["En 500 generaciones, casi toda la población es más oscura", "Evolución"], ["No queda ningún individuo vivo de la especie", "Extinción"]], pista: "Pregúntate: ¿le pasa a uno, a la población entera con el tiempo, o a la especie completa?", explicacion: "Un individuo puede ajustarse, una población evoluciona a lo largo de generaciones y una especie se extingue cuando muere su último individuo." },

    { id: "fo1", tema: "Qué es un fósil", tipo: "alternativas", enunciado: "¿Cuál de estos NO sería un fósil?", opciones: ["La marca de una hoja en una roca de hace 100 millones de años", "El hueso de una vaca que murió el verano pasado", "Huellas de pisadas en ceniza de hace 3,6 millones de años", "Un insecto dentro de ámbar de hace 40 millones de años"], correcta: 1, pista: "La definición tiene dos partes: ser resto o huella de un ser vivo y… ¿de cuándo?", explicacion: "Un fósil debe venir de una época geológica pasada. Un hueso de hace meses es un resto, pero no un fósil." },
    { id: "fo2", tema: "Qué es un fósil", tipo: "alternativas", enunciado: "¿Por qué es tan poco frecuente que un animal se fosilice?", opciones: ["Porque solo se fosilizan los animales grandes", "Porque los fósiles se forman únicamente en desiertos", "Porque necesita quedar protegido pronto, antes de que se lo coman o se descomponga", "Porque los huesos no contienen nada duro"], correcta: 2, pista: "Imagina un guanaco muerto al aire libre. ¿Qué le pasa en unas semanas?", explicacion: "Sin un entierro rápido, carroñeros, bacterias y erosión destruyen el cuerpo antes de que los minerales actúen." },
    { id: "fo3", tema: "Qué es un fósil", tipo: "ordenar", enunciado: "Ordena cómo se forma un fósil por petrificación.", items: ["El animal muere", "Barro o arena lo cubren", "Lo blando se descompone y se acumulan más capas encima", "Los minerales reemplazan poco a poco el hueso", "La erosión o una excavación lo dejan a la vista"], pista: "Parte por lo obvio y termina cuando alguien puede verlo.", explicacion: "Muerte, entierro, descomposición de lo blando, reemplazo por minerales y, mucho después, exposición." },

    { id: "ti1", tema: "Tipos de fósiles", tipo: "unir", enunciado: "Une cada hallazgo con su tipo de fósil.", pares: [["Tronco convertido en piedra", "Petrificación"], ["Forma de una concha marcada en la roca, sin la concha", "Molde"], ["Mosquito atrapado en ámbar", "Inclusión"]], pista: "En uno se reemplazó el material, en otro solo quedó la forma y en otro el ser vivo quedó adentro de algo.", explicacion: "Petrificación: minerales reemplazan lo duro. Molde: queda la forma. Inclusión: el organismo queda dentro de resina, hielo u otra sustancia." },
    { id: "ti2", tema: "Tipos de fósiles", tipo: "alternativas", enunciado: "Aparece una cría de mamut con piel y pelo en el hielo de Siberia. ¿Qué tipo de conservación es?", opciones: ["Petrificación", "Molde", "Inclusión", "Ninguna, porque los fósiles siempre son de piedra"], correcta: 2, pista: "El animal está casi entero y metido dentro de algo.", explicacion: "Es una inclusión: el organismo quedó dentro de hielo y se preservó casi sin alteraciones." },
    { id: "ti3", tema: "Tipos de fósiles", tipo: "alternativas", enunciado: "Quieres estudiar el color del pelo de un animal extinto. ¿Qué fósil te daría más posibilidades?", opciones: ["Un hueso petrificado", "Un molde de su cráneo", "Sus huellas", "Una inclusión en hielo"], correcta: 3, pista: "El pelo es un tejido blando. ¿Qué tipo de conservación guarda lo blando?", explicacion: "La petrificación conserva lo duro y los moldes, la forma. Solo una inclusión suele guardar piel y pelo." },

    { id: "es1", tema: "Leer los estratos", tipo: "alternativas", enunciado: "En un acantilado sin alteraciones, encuentras conchas en la capa 2 (contando desde arriba) y huesos en la capa 5. ¿Qué puedes decir?", opciones: ["Los huesos son más antiguos que las conchas", "Las conchas son más antiguas que los huesos", "Tienen la misma edad porque están en el mismo acantilado", "No se puede decir nada sobre cuál es más antiguo"], correcta: 0, pista: "¿Qué capa tuvo que existir primero para que la otra pudiera ponerse encima?", explicacion: "Por el principio de superposición, si las capas no se han alterado, lo de más abajo es más antiguo." },
    { id: "es2", tema: "Leer los estratos", tipo: "ordenar", enunciado: "Ordena estos fósiles del más antiguo al más reciente.", items: ["Amonite del Jurásico", "Dinosaurio Arackar", "Ballena de Cerro Ballena", "Macrauquenia de la edad de hielo"], pista: "Piensa en qué capa apareció cada uno al excavar. El mar con ballenas es posterior a los dinosaurios de Atacama.", explicacion: "Amonite (unos 160 millones de años), Arackar (80 a 66 millones), ballena (9 a 6 millones) y macrauquenia (miles de años)." },
    { id: "es3", tema: "Leer los estratos", tipo: "alternativas", enunciado: "Un terremoto y el empuje de la cordillera doblaron unas capas hasta darlas vuelta. ¿Qué debe hacer una paleontóloga?", opciones: ["Asumir igual que lo de abajo es lo más antiguo", "Botar los fósiles, porque ya no sirven", "Buscar otras evidencias antes de fechar, porque la regla supone capas sin alterar", "Concluir que todos los fósiles tienen la misma edad"], correcta: 2, pista: "El principio de superposición tiene una condición. ¿Cuál?", explicacion: "La regla vale solo si las capas no se han invertido. Si se alteraron, hay que usar otras pistas, como la datación de rocas." },

    { id: "oi1", tema: "Observar e inferir", tipo: "alternativas", enunciado: "¿Cuál de estas frases sobre las huellas de Laetoli es una observación?", opciones: ["Iban arrancando del volcán", "Eran una familia", "Hay dos hileras de pisadas que van en la misma dirección", "Tenían miedo"], correcta: 2, pista: "¿Cuál podrías comprobar solo mirando y midiendo, sin imaginar una historia?", explicacion: "Las hileras y su dirección se ven. El parentesco, la huida y el miedo serían inferencias (y algunas muy débiles)." },
    { id: "oi2", tema: "Observar e inferir", tipo: "unir", enunciado: "Une cada observación con la inferencia que permite.", pares: [["Orificios nasales muy atrás en el cráneo", "Pudo tener trompa"], ["Conchas marinas en un cerro", "Ese lugar estuvo bajo el mar"], ["Dientes anchos y planos", "Comía plantas"]], pista: "Parte por la que te parezca más fácil y deja la otra por descarte… pero explícate por qué.", explicacion: "Cada inferencia conecta algo visible con lo que sabemos de seres vivos y ambientes actuales." },
    { id: "oi3", tema: "Observar e inferir", tipo: "alternativas", enunciado: "Se descubre una macrauquenia con tejido blando y se ve que no tenía trompa. ¿Qué debería hacer la ciencia?", opciones: ["Ignorarla, porque los libros ya dicen que tenía trompa", "Revisar la inferencia, porque la nueva evidencia la contradice", "Decir que ese animal no era una macrauquenia", "Concluir que las inferencias nunca sirven"], correcta: 1, pista: "La trompa era una deducción a partir del cráneo. ¿Qué pasa con una deducción cuando aparece un dato mejor?", explicacion: "Las inferencias científicas son revisables. Si llega mejor evidencia, se corrigen; eso es parte de cómo funciona la ciencia." },

    { id: "ch1", tema: "Chile en el pasado", tipo: "alternativas", enunciado: "¿Qué sugiere haber encontrado una macrauquenia cerca de Calama?", opciones: ["Que las macrauquenias no necesitaban agua", "Que en esa época el lugar tenía más agua y vegetación que hoy", "Que Calama siempre ha sido igual de seco", "Que el animal venía de África"], correcta: 1, pista: "¿De qué vive un herbívoro de una tonelada?", explicacion: "Un herbívoro de ese tamaño necesita mucha vegetación y agua, así que se infiere un ambiente más húmedo que el desierto actual." },
    { id: "ch2", tema: "Chile en el pasado", tipo: "numero", enunciado: "Arackar vivió hasta hace unos 66 millones de años. Cerro Ballena tiene ballenas de hace unos 6 millones de años. ¿Cuántos millones de años pasaron entre ambos?", respuesta: 60, tolerancia: 0, pista: "Los dos números están medidos hacia atrás desde hoy. Busca la distancia entre ellos.", explicacion: "66 − 6 = 60 millones de años." },
    { id: "ch3", tema: "Chile en el pasado", tipo: "alternativas", enunciado: "“Si hubiera estado en Atacama hace 20.000 años, podría haber visto a una macrauquenia corriendo detrás de un Arackar.” ¿Qué pasa con esa frase?", opciones: ["Es correcta, porque ambos vivieron en el norte de Chile", "Es falsa, porque Arackar se había extinguido más de 65 millones de años antes", "Es falsa, porque Arackar era marino", "Es correcta, pero solo en verano"], correcta: 1, pista: "Compartieron región. ¿Compartieron época?", explicacion: "Arackar es del Cretácico (80 a 66 millones de años) y la macrauquenia, de la edad de hielo. Los separan más de 65 millones de años." }
  ],

  botin: {
    resumen: [
      "Un fósil es un resto o huella de un ser vivo de una época geológica pasada.",
      "Tres formas comunes: petrificación (copia en piedra), molde (queda la forma) e inclusión (queda dentro de ámbar o hielo).",
      "Si las capas no se han alterado, el fósil de más abajo es el más antiguo.",
      "Observar es registrar lo que se ve; inferir es deducir algo a partir de esa evidencia, y puede corregirse.",
      "Evolución es el cambio de los rasgos heredables de las poblaciones a lo largo de muchas generaciones."
    ],
    tarjetas: [
      { frente: "¿Qué es un fósil?", dorso: "Resto o huella de un ser vivo de una época geológica pasada." },
      { frente: "¿Qué es un estrato?", dorso: "Una capa de sedimentos o roca. Sin alteraciones, la de abajo es la más antigua." },
      { frente: "Molde vs. inclusión", dorso: "Molde: queda solo la forma. Inclusión: queda el organismo, dentro de ámbar o hielo." },
      { frente: "“Tiene tres dedos” / “Corría rápido”", dorso: "La primera es observación. La segunda es inferencia." },
      { frente: "¿Evoluciona un individuo?", dorso: "No. Evolucionan las poblaciones, a lo largo de generaciones." }
    ],
    carta: { nombre: "Macrauquenia", rareza: "Épica", texto: "Parecía un camello, pisaba con tres dedos y sobrevivió hasta la última edad de hielo.", img: "img/bio-1-1/carta.jpg" }
  }
};
