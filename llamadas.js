/*
 * Llamada de Don Anselmo (caso 2, tablero del caballo).
 *
 * Don Anselmo solo sabe lo que dice el enunciado del caso. Primero cuenta la situación, después hace
 * las tres preguntas en el orden de las fases del enunciado: ejercicio, fatiga y recuperación.
 * No pregunta por enzimas ni reacciones. Las explicaciones que da el jugador tras cada respuesta sí
 * usan el razonamiento completo del grupo (hígado, NAD⁺, lactato, ciclo de Cori, glucógeno).
 *
 * Hacen falta al menos APRUEBA respuestas correctas para calmarle.
 */
const LLAMADAS = {
  nombre: 'Don Anselmo',
  titulo: '📞 Llamada urgente de Don Anselmo',
  intro: 'Mire, le llamo por Centella, mi caballo de deporte. Hoy ha hecho la sesión: calentamiento, galope fuerte y un paseo al paso. ' +
         'El veterinario me dice que la glucosa y el oxígeno de la sangre están bien, pero yo no me fío de nada. ' +
         '¡Explíqueme qué le pasa, por favor!',
  pasos: [
    {
      habla: 'Primero, ¿qué ha hecho exactamente? Calentó, galopó fuerte y luego anduvo al paso. ¿Eso es lo que hace un caballo de deporte?',
      pregunta: '¿Qué le contestas?',
      opciones: [
        { texto: 'Sí, ningún caballo debería hacer tanto ejercicio.', ok: false },
        { texto: 'No: ha hecho el ejercicio previsto, en tres fases, y está bien.', ok: true },
        { texto: 'Tendría que haber estado quieto, eso es un error del entrenador.', ok: false }
      ],
      explica: 'Al calentar, el músculo usa glucosa y glucógeno, y el piruvato entra al ciclo de Krebs. ' +
               'Al galopar, la demanda de ATP sube tanto que la glucólisis se acelera y produce lactato, que regenera el NAD⁺ que la glucólisis necesita. ' +
               'Al andar al paso, el caballo vuelve a su ritmo normal. Todo forma parte del ejercicio previsto.'
    },
    {
      habla: 'Al final del galope se ha quedado sin fuerzas en las patas y respira mucho más deprisa. ¿Eso es grave?',
      pregunta: '¿Qué le contestas?',
      opciones: [
        { texto: 'Es normal después de un galope fuerte: se cansa y respira más deprisa.', ok: true },
        { texto: 'Es grave: hay que llamar al veterinario ya.', ok: false },
        { texto: 'Sí, y lo mejor es no volver a sacarlo a entrenar.', ok: false }
      ],
      explica: 'La fatiga no la causa solo el lactato. Influyen la acumulación de fosfato inorgánico, ADP y protones, ' +
               'y los cambios en el equilibrio iónico del músculo. El lactato indica sobre todo que la glucólisis va muy deprisa. ' +
               'La respiración más rápida también es normal: elimina el CO₂ que produce el músculo y mantiene el equilibrio ácido-base.'
    },
    {
      habla: 'Y cuando baja el ritmo, ¿se recupera o se queda así? ¡Dígame la verdad!',
      pregunta: '¿Qué le contestas?',
      opciones: [
        { texto: 'No se recuperará nunca.', ok: false },
        { texto: 'Se recupera al instante con una inyección.', ok: false },
        { texto: 'Se recupera poco a poco al andar despacio, como indica el parte.', ok: true }
      ],
      explica: 'Al bajar la intensidad, la mitocondria vuelve a poder con el piruvato, así que el lactato deja de acumularse. ' +
               'El corazón y las fibras musculares oxidativas lo oxidan. El hígado lo convierte en glucosa mediante gluconeogénesis (ciclo de Cori) y la devuelve a la sangre. ' +
               'El glucógeno muscular se repone después, a partir de la glucosa de la sangre, y tarda horas. La fuerza vuelve de forma progresiva.'
    },
    {
      habla: '¿Y ha tenido el caballo algún problema con los pies? ¿Le ha salido algo en la piel? Es que lo he visto bajo la luz de la cocina y no me ha gustado nada.',
      pregunta: '¿Qué le contestas?',
      opciones: [
        { texto: 'Nada de eso: el parte solo habla del ejercicio y de su respiración.', ok: true },
        { texto: 'Sí, seguro que tiene algo en los cascos.', ok: false },
        { texto: 'Sí, y es contagioso para las ovejas.', ok: false }
      ],
      explica: 'El caso solo describe el ejercicio: tres fases, fatiga muscular y respiración más rápida. La glucemia y la oxigenación son normales. ' +
               'Nada en el caso apunta a un problema de piel o de pies, así que no hay motivo para alarmarse.'
    },
    {
      habla: 'Me han dicho que tendría que dejarle una semana sin comer, para que se reponga. ¿Eso es lo que hay que hacer, verdad? ¡Dígame que sí!',
      pregunta: '¿Qué le contestas?',
      opciones: [
        { texto: 'No hace falta: el glucógeno se repone con la glucosa de la sangre durante la recuperación.', ok: true },
        { texto: 'Sí, cuanto menos coma, antes se recupera.', ok: false },
        { texto: 'Sí, con una semana sin comer tendrá fuerza otra vez.', ok: false }
      ],
      explica: 'El glucógeno muscular se repone con glucosa de la sangre que entra en el músculo, se fosforila a glucosa-6-fosfato y se incorpora por glucogenogénesis. ' +
               'Además, el hígado mantiene la glucemia gracias al glucógeno hepático y al lactato que llega por el ciclo de Cori. Ayunar no ayuda; la reposición se hace con una dieta normal.'
    },
    {
      habla: 'Vale, pero entonces, ¿cuánto tarda en reponerse? Quiero saber si puedo ir a la feria del domingo con él.',
      pregunta: '¿Qué le contestas?',
      opciones: [
        { texto: 'Hay que darle tiempo: la reposición del glucógeno es lenta y depende de la glucosa disponible.', ok: true },
        { texto: 'Mañana mismo estará como nuevo.', ok: false },
        { texto: 'Nunca más podrá ir a una feria.', ok: false }
      ],
      explica: 'La reposición completa no es inmediata. Depende de la glucosa disponible, de la actividad de la glucógeno sintasa y del nivel de ATP en la célula. ' +
               'Mientras tanto, el hígado sigue manteniendo la glucemia y el lactato se va consumiendo.'
    }
  ],
  aprueba: 4,
  bien: {
    titulo: '🐴 Centella está bien',
    texto: 'Don Anselmo se queda en silencio y dice: «Entonces solo está cansado… ¡como yo después de subir al tercer piso!». ' +
           'Cuelga más tranquilo. Puede volver a la pradera con una zanahoria y una siesta.'
  },
  mal: {
    titulo: '😰 Don Anselmo sigue preocupado',
    texto: '«¿Cómo que solo está cansado? No me convence. Vuelva a llamarme, no voy a dormir hasta que me lo explique». ' +
           'Mientras no lo calme, perderá su turno cada vez que le toque jugar.'
  }
};
