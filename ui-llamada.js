/*
 * Ventana de la llamada de Don Anselmo. El servidor (motor.js, fase 'llamada') decide cuándo toca.
 * Al colgar, se envía el resultado: calmado o no. Si no ha calmado, el jugador pierde su turno
 * cada vez que le toque hasta que consiga calmarlo.
 */
Object.assign(UI, {
  revisarLlamada() {
    const v = UI.V;
    if (!v || v.turnoFase !== 'llamada' || !UI.esMiTurno() || UI.llamadaAbierta) return;
    UI.llamadaAbierta = true;
    setTimeout(() => UI.iniciarLlamada(), 1200);      // deja tiempo a la tarjeta de la casilla, si la hay
  },

  iniciarLlamada() {
    if (UI.V.turnoFase !== 'llamada') { UI.llamadaAbierta = false; return; }
    if (UI.llamada && UI.llamada.activa) return;                   // ya hay una llamada en curso: no reabrir
    UI.llamada = { pasos: LLAMADAS.elegirPasos(), i: 0, aciertos: 0, activa: true };
    UI.llamadaAbierta = true;
    UI.mostrarPasoLlamada();
  },

  mostrarPasoLlamada() {
    const ll = UI.llamada, paso = ll.pasos[ll.i];
    UI.ventana(esc(LLAMADAS.titulo), 'amarillo',
      `<div class="llamada">
         <div class="llamada-quien">📞 <b>${esc(LLAMADAS.nombre)}</b> · pregunta ${ll.i + 1} de ${LLAMADAS.pasos}</div>
         <p class="llamada-habla">«${esc(paso.habla)}»</p>
         <div class="llamada-opciones">
           ${paso.opciones.map((o, k) => `<button class="btn claro ancho" data-op="${k}">${esc(o.texto)}</button>`).join('')}
         </div>
       </div>`, true);
    document.querySelectorAll('#capas [data-op]').forEach(b => b.addEventListener('click', () => UI.responderLlamada(+b.dataset.op)));
  },

  responderLlamada(k) {
    const ll = UI.llamada, op = ll.pasos[ll.i].opciones[k];
    if (op.ok) { ll.aciertos++; sonidos.clic(); } else sonidos.mal();
    const ultimo = ll.i === LLAMADAS.pasos - 1;
    const reaccion = op.ok ? 'Don Anselmo respira aliviado un momento.' : 'Don Anselmo grita: «¡Eso no me lo creo!».';
    UI.ventana(esc(LLAMADAS.titulo), op.ok ? 'verde' : 'rojo',
      `<div class="llamada"><p class="llamada-preg">${op.ok ? '✅' : '❌'} ${esc(reaccion)}</p>
         <p class="llamada-explica"><b>Lo que le explicamos:</b> ${esc(paso.explica)}</p>
         <div class="pie"><button class="btn" id="llamadaSig">${ultimo ? 'Ver el desenlace' : 'Siguiente pregunta'}</button></div></div>`, true);
    $('llamadaSig').addEventListener('click', () => {
      ll.i++;
      if (ll.i < LLAMADAS.pasos) UI.mostrarPasoLlamada(); else UI.finLlamada();
    });
  },

  finLlamada() {
    const ll = UI.llamada, bien = ll.aciertos >= LLAMADAS.aprueba, msg = bien ? LLAMADAS.bien : LLAMADAS.mal;
    UI.llamadaBien = bien;
    if (bien) { sonidos.gana(); lluviaConfeti(); } else sonidos.turno();
    UI.ventana(esc(msg.titulo), bien ? 'verde' : 'amarillo',
      `<div class="llamada"><p class="llamada-preg">${esc(msg.texto)}</p>
         <p class="ayuda">Aciertos: ${ll.aciertos} de ${LLAMADAS.pasos}. Hacen falta ${LLAMADAS.aprueba}.</p>
         <div class="pie"><button class="btn" onclick="UI.colgarLlamada()">Colgar</button></div></div>`, true);
  },

  colgarLlamada() {
    if (UI.llamada) UI.llamada.activa = false;
    UI.llamadaAbierta = false;
    UI.cerrarCapas();
    UI.enviar({ a: 'llamada', calmado: !!UI.llamadaBien });
  }
});
