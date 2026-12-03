/*
 * Llamadas de Don Anselmo (caso 2, tablero del caballo).
 *
 * Don Anselmo solo sabe lo que dice el enunciado del caso: ejercicio en tres fases, fatiga muscular,
 * respiración más rápida y recuperación al paso. No pregunta por enzimas ni reacciones, y no da explicaciones:
 * los jugadores tienen que deducir por qué el caballo está bien.
 *
 * Cada pregunta tiene una respuesta tranquilizadora basada en el enunciado. Hacen falta PASOS preguntas
 * y al menos APRUEBA aciertos para calmarle.
 */
const LLAMADAS = (() => {
  const POOL = [
    {
      habla: '¡Mi caballo ha hecho tres cosas seguidas: calentar, galopar y andar al paso! ¿Lo he matado con tanto ejercicio?',
      opciones: [
        { texto: 'No: ha hecho el ejercicio previsto, en tres fases, y está bien.', ok: true },
        { texto: 'Sí, ningún caballo debería hacer tanto ejercicio.', ok: false },
        { texto: 'Tendría que haber estado quieto, eso es un error del entrenador.', ok: false }
      ]
    },
    {
      habla: '¡Al final del galope se ha quedado sin fuerzas y respira como un fuelle! ¿Eso es grave?',
      opciones: [
        { texto: 'Es normal después de un galope fuerte: se cansa y respira más deprisa.', ok: true },
        { texto: 'Es grave: tiene algo en los pulmones y hay que llamar al veterinario ya.', ok: false },
        { texto: 'Sí, y lo mejor es no volver a sacarlo a entrenar.', ok: false }
      ]
    },
    {
      habla: '¿Y ahora? ¿Se recupera o se queda así para siempre? ¡Dígame la verdad!',
      opciones: [
        { texto: 'Se recupera poco a poco al andar despacio, como indica el parte.', ok: true },
        { texto: 'No se recuperará nunca.', ok: false },
        { texto: 'Se recupera al instante con una inyección.', ok: false }
      ]
    },
    {
      habla: '¡Ha respirado más rápido de lo normal! ¿Le falta aire? ¡Dígame que no se ahoga!',
      opciones: [
        { texto: 'No: respirar más rápido es lo que hace cualquier caballo cuando galopa fuerte.', ok: true },
        { texto: 'Sí, le falta aire: hay que llevarlo a urgencias ya.', ok: false },
        { texto: 'Sí, eso demuestra que el corazón le ha fallado.', ok: false }
      ]
    },
    {
      habla: '¡Se ha quedado sin fuerza en las patas! ¿Va a volver a ser mi caballo de deporte, o lo he perdido para siempre?',
      opciones: [
        { texto: 'Vuelve: la fuerza regresa con la recuperación al paso.', ok: true },
        { texto: 'Lo ha perdido para siempre.', ok: false },
        { texto: 'Solo recupera la fuerza en una pata.', ok: false }
      ]
    }
  ];

  const PASOS = 3;
  const APRUEBA = 2;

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
      texto: 'Don Anselmo se queda en silencio y dice: «Entonces solo está cansado… ¡como yo después de subir al tercer piso!». ' +
             'Cuelga más tranquilo. Puede volver a la pradera con una zanahoria y una siesta.'
    },
    mal: {
      titulo: '😰 Don Anselmo sigue preocupado',
      texto: '«¿Cómo que solo está cansado? No me convence. Vuelva a llamarme, no voy a dormir hasta que me lo explique». ' +
             'Mientras no lo calme, perderá su turno cada vez que le toque jugar.'
    }
  };
})();
