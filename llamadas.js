/*
 * Llamadas del caso 2 («Uso de la glucosa en el caballo»).
 *
 * Son un minijuego aparte: se activan al caer en algunas casillas de paso (casos.js, campo «llamadas»).
 * Solo las ve el jugador que cae en la casilla, y no cambian el estado de la partida.
 *
 * Contenido basado en el enunciado del caso 2, en su respuesta modelo y en el esquema y la V1
 * escritos a mano por el grupo (glucógeno-glucosa, glicólisis, NAD⁺/NADH, piruvato → lactato).
 * Mensaje de fondo: el caballo está bien, solo está cansado de forma fisiológica.
 */
const LLAMADAS = (() => {
  /* Cada paso: lo que dice el propietario, la pregunta, tres opciones (una sola correcta) y la explicación. */
  const POOL = [
    {
      habla: '¡Por favor, dígame algo! El análisis dice que el glucógeno de los músculos de Centella está por los suelos. ¡Se le acaba la gasolina! Llevo toda la noche sin dormir.',
      pregunta: '¿Qué le contestas?',
      opciones: [
        { texto: 'Tranquilo: el glucógeno muscular se gasta en el ejercicio y se repone después.', ok: true,
          reaccion: 'Exacto. El glucógeno muscular es la reserva que se usa para moverse, y se gasta con normalidad.' },
        { texto: 'Tiene una hipoglucemia grave y hay que darle azúcar ya.', ok: false,
          reaccion: 'Nada de hipoglucemia. La glucosa en sangre sale dentro de los valores normales.' },
        { texto: 'Su hígado ha dejado de funcionar por completo.', ok: false,
          reaccion: 'El hígado sigue funcionando. Su glucógeno está bajo, pero eso también es normal tras un esfuerzo intenso.' }
      ],
      explica: 'El caso indica que la glucemia es normal. El glucógeno muscular se degrada a glucosa-6-fosfato, que entra en la glicólisis, y se va reponiendo durante la recuperación.'
    },
    {
      habla: '¡Y encima quema el glucógeno en vez de la glucosa de la sangre! Eso tiene que ser peor, ¿verdad? Dígame que es peor, así tengo algo de que quejarme.',
      pregunta: '¿Qué rinde más en energía?',
      opciones: [
        { texto: 'Peor: la glucosa de la sangre rinde más que la del glucógeno.', ok: false,
          reaccion: 'Al revés. Usar glucógeno le da más ATP por unidad de glucosa.' },
        { texto: 'Mejor: una unidad de glucosa del glucógeno da 3 ATP netos y una de la sangre da 2, porque no gasta el ATP de la hexoquinasa.', ok: true,
          reaccion: 'Así es. La glucogenólisis se salta el paso de la hexoquinasa, que consume ATP.' },
        { texto: 'Da lo mismo de dónde salga la glucosa.', ok: false,
          reaccion: 'No da lo mismo: el origen de la glucosa cambia el balance de ATP.' }
      ],
      explica: 'Con glucosa de la sangre, la hexoquinasa y la fosfofructoquinasa gastan 2 ATP y la glucólisis produce 4: quedan 2 netos. Con glucógeno no hace falta la hexoquinasa, así que quedan 3 netos. La respuesta modelo lo indica tal cual.'
    },
    {
      habla: 'He copiado un esquema del cuaderno: dice que la glucólisis necesita NAD⁺ y devuelve NADH, y que luego el piruvato se convierte en lactato. ¿Para qué iba a hacer eso el caballo? ¡Me va a explotar la cabeza!',
      pregunta: '¿Para qué sirve convertir el piruvato en lactato?',
      opciones: [
        { texto: 'Para regenerar NAD⁺, que la glucólisis necesita para seguir produciendo ATP rápido.', ok: true,
          reaccion: 'Eso es. La lactato deshidrogenasa devuelve NAD⁺ al citosol para que la glucólisis no se pare.' },
        { texto: 'Para fabricar más NADH y que el caballo tenga más energía.', ok: false,
          reaccion: 'Al revés: el lactato se forma para gastar NADH y dejar NAD⁺ libre.' },
        { texto: 'Para guardar el oxígeno del músculo.', ok: false,
          reaccion: 'No guarda oxígeno. La conversión ocurre aunque el oxígeno esté normal.' }
      ],
      explica: 'La reacción es piruvato + NADH + H⁺ ⇌ lactato + NAD⁺. Sin NAD⁺ libre, la gliceraldehído-3-fosfato deshidrogenasa se bloquea y la glucólisis se para. La lactato deshidrogenasa evita ese bloqueo.'
    },
    {
      habla: '¡El lactato de Centella está por las nubes! Leí que el lactato es lo que hace perder fuerza a los caballos. ¿Me va a dar un infarto de un momento a otro?',
      pregunta: '¿Es el lactato la causa directa de la fatiga?',
      opciones: [
        { texto: 'Sí, el lactato es el veneno que le quita la fuerza.', ok: false,
          reaccion: 'El lactato no es la causa directa de la fatiga, aunque lo parezca.' },
        { texto: 'No: el lactato indica que la glucólisis va muy deprisa. La fatiga viene de ADP, fosfato, protones y del aparato contráctil.', ok: true,
          reaccion: 'Muy bien. El lactato es un indicador del flujo glucolítico, no la causa única de la fatiga.' },
        { texto: 'Sí, pero solo porque la sangre se ha quedado sin oxígeno.', ok: false,
          reaccion: 'La oxigenación del caballo es normal. Aquí el oxígeno no es el problema.' }
      ],
      explica: 'El lactato sanguíneo sube mucho, pero la respuesta modelo lo describe como indicador de un flujo glucolítico elevado. La fatiga se atribuye a la acumulación de fosfato, ADP y protones, y a alteraciones del equilibrio iónico y del aparato contráctil.'
    },
    {
      habla: '¡Pero si la oxigenación está bien! Lo dice el análisis. Entonces, ¿por qué respira como si le faltara aire? ¿Le falta oxígeno en las patas? ¡Es una asfixia encubierta!',
      pregunta: '¿Qué le explicas?',
      opciones: [
        { texto: 'Sí, le falta oxígeno en el músculo y por eso produce lactato.', ok: false,
          reaccion: 'El caso dice que la oxigenación y la glucemia se mantienen normales. No hay falta de oxígeno.' },
        { texto: 'No: el oxígeno y la glucosa están normales. La demanda de ATP supera lo que procesa la mitocondria, y respirar más rápido es normal.', ok: true,
          reaccion: 'Sin alteración del oxígeno: es el ritmo del ejercicio, no una enfermedad.' },
        { texto: 'Sí, la respiración rápida demuestra que la sangre no transporta oxígeno.', ok: false,
          reaccion: 'La respiración rápida es parte de la respuesta normal al ejercicio, y el transporte de oxígeno está bien.' }
      ],
      explica: 'Con oxígeno normal, la mitocondria sigue funcionando, pero el flujo glucolítico es tan alto que la piruvato deshidrogenasa y las lanzaderas no dan abasto. El aumento de la frecuencia respiratoria forma parte de la respuesta fisiológica al ejercicio.'
    },
    {
      habla: 'Mi nieto ha leído vuestro cuaderno y dice que, al pararse el caballo, se vuelve a las condiciones anaerobias y por eso se acaba el lactato. ¡Yo creía que el lactato era de los días sin oxígeno! ¿Me lo confirma?',
      pregunta: '¿Qué le respondes?',
      opciones: [
        { texto: 'Sí: en reposo el caballo vuelve a estar sin oxígeno, por eso el lactato baja.', ok: false,
          reaccion: 'En reposo el oxígeno es normal. Las condiciones no vuelven a ser anaerobias.' },
        { texto: 'No: en reposo la demanda de ATP baja y la mitocondria vuelve a procesar el piruvato. El lactato se oxida o se usa en el hígado.', ok: true,
          reaccion: 'Exacto. Al bajar la intensidad, la oxidación mitocondrial alcanza y el lactato se consume.' },
        { texto: 'El lactato baja solo porque el caballo deja de respirar.', ok: false,
          reaccion: 'El caballo sigue respirando. El lactato baja porque se consume, no porque se deje de respirar.' }
      ],
      explica: 'Corrige un error del esquema inicial: la fermentación láctica no depende de un fallo de oxígeno, sino del desequilibrio entre la glucólisis y la oxidación mitocondrial. Durante la recuperación la mitocondria vuelve a ser suficiente y el lactato pasa a ser combustible.'
    },
    {
      habla: 'Vale, ya tengo lo del lactato. ¿Y ahora? ¿Se queda en Centella para siempre, como un cascote dentro del músculo?',
      pregunta: '¿Qué pasa con el lactato durante la recuperación?',
      opciones: [
        { texto: 'Se queda en el músculo: no tiene salida.', ok: false,
          reaccion: 'El lactato sale a la sangre y se usa en otros tejidos.' },
        { texto: 'Se oxida en el corazón y en las fibras tipo I, o pasa al hígado para hacer glucosa (ciclo de Cori).', ok: true,
          reaccion: 'Así es. El lactato se recicla como combustible y como materia prima para la glucosa.' },
        { texto: 'Se elimina tal cual por la orina.', ok: false,
          reaccion: 'El lactato no sale por la orina sin transformarse. Lo reutiliza el propio organismo.' }
      ],
      explica: 'El lactato sale a la sangre por los transportadores MCT. Al bajar la intensidad, el corazón y las fibras oxidativas lo oxidan, y el hígado lo convierte en glucosa por gluconeogénesis (ciclo de Cori). Por eso su nivel en sangre vuelve a la normalidad.'
    },
    {
      habla: 'Y el glucógeno, ¿de dónde saca el caballo la glucosa para reponerlo? Mi cuñado dice que se gasta para hacer glucosa y que ya no vuelve. ¡Que no se va a recuperar!',
      pregunta: '¿Cómo se repone el glucógeno muscular?',
      opciones: [
        { texto: 'Con glucosa de la sangre que entra en el músculo, se fosforila y se incorpora al glucógeno por glucogenogénesis.', ok: true,
          reaccion: 'Eso. El glucógeno se rehace poco a poco, no al instante.' },
        { texto: 'Con el lactato directamente, sin pasar por la glucosa.', ok: false,
          reaccion: 'El lactato no entra directo en el glucógeno muscular. Primero se convierte en glucosa en el hígado.' },
        { texto: 'Solo con glucosa que produce el hígado, sin que llegue al músculo.', ok: false,
          reaccion: 'La glucosa del hígado llega a la sangre, y el músculo la capta desde ahí.' }
      ],
      explica: 'La respuesta modelo describe cómo entra la glucosa en el músculo, se fosforila a glucosa-6-fosfato y se incorpora por glucogenogénesis, con la glucógeno sintasa activa. Es un proceso lento, que depende de la glucosa disponible y del nivel de ATP.'
    }
  ];

  const PASOS = 4;      // preguntas por llamada
  const APRUEBA = 3;    // aciertos necesarios para que el caballo aparezca como «solo cansado»

  /* Saca PASOS preguntas distintas del grupo (mezcla de Fisher-Yates). */
  function elegirPasos() {
    const a = POOL.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, PASOS);
  }

  return {
    nombre: 'Don Anselmo',
    titulo: '📞 Llamada urgente de Don Anselmo',
    pasos: PASOS,
    aprueba: APRUEBA,
    elegirPasos,
    bien: {
      titulo: '🐴 Centella está bien',
      texto: 'Don Anselmo se queda en silencio, respira hondo y dice: «Entonces solo está cansado… ¡como yo después de subir al tercer piso!». ' +
             'Centella ha gastado su glucógeno en el galope, ha producido lactato porque la glucólisis iba muy deprisa, y ahora se está recuperando. ' +
             'Puede volver a la pradera con una zanahoria y una siesta.'
    },
    mal: {
      titulo: '😰 Don Anselmo sigue preocupado',
      texto: '«¿Y por qué tiene el lactato por las nubes? He leído un foro de madrugada y dice que es gravísimo. Vuelva a llamarme mañana, por si acaso». ' +
             'Antes de volver a llamarle, repasa el caso: Centella solo está cansado de forma fisiológica. La respuesta modelo explica por qué.'
    }
  };
})();
