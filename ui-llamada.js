/*
 * Ventana de la llamada de Don Anselmo. El servidor (motor.js, fase 'llamada') decide cuándo toca.
 * Los botones usan onclick en línea, como el resto de la aplicación. Al colgar se envía el resultado:
 * calmado o no. Si no ha calmado, el jugador pierde su turno cada vez que le toque.
 */
Object.assign(UI, {
  /* Abre sola la llamada cuando llega una pendiente. No bloquea a nadie más: solo se ve en tu pantalla. */
  revisarLlamada() {
    const v = UI.V, yo = v && v.jugadores.find(x => x.id === v.yoId);
    if (!yo || !yo.llamadaPendiente || UI.llamadaAbierta) return;
    UI.llamadaAbierta = true;
    setTimeout(() => UI.iniciarLlamada(), 800);
  },

  iniciarLlamada() {
    const yo = UI.V && UI.V.jugadores.find(x => x.id === UI.V.yoId);
    if (!yo || !yo.llamadaPendiente) { UI.llamadaAbierta = false; return; }
    if (UI.llamada && UI.llamada.activa) return;
    UI.llamada = { i: -1, aciertos: 0, activa: true, respondida: false };
    UI.llamadaAbierta = true;
    UI.mostrarIntroLlamada();
  },

  /* Primero, la situación contada por Don Anselmo. */
  mostrarIntroLlamada() {
    UI.ventana(esc(LLAMADAS.titulo), 'amarillo',
      `<div class="llamada">
         <div class="llamada-quien">📞 <b>${esc(LLAMADAS.nombre)}</b></div>
         <p class="llamada-habla">«${esc(LLAMADAS.intro)}»</p>
         <div class="pie"><button class="btn" onclick="UI.siguienteLlamada()">Vale, pregunte</button></div>
       </div>`, true);
  },

  /* Avanza a la siguiente pregunta, en orden. */
  siguienteLlamada() {
    const ll = UI.llamada;
    ll.i++;
    if (ll.i < LLAMADAS.pasos.length) UI.mostrarPasoLlamada(); else UI.finLlamada();
  },

  mostrarPasoLlamada() {
    const ll = UI.llamada, paso = LLAMADAS.pasos[ll.i];
    ll.respondida = false;
    UI.ventana(esc(LLAMADAS.titulo), 'amarillo',
      `<div class="llamada">
         <div class="llamada-quien">📞 <b>${esc(LLAMADAS.nombre)}</b> · pregunta ${ll.i + 1} de ${LLAMADAS.pasos.length}</div>
         <p class="llamada-habla">«${esc(paso.habla)}»</p>
         <p class="llamada-preg"><b>${esc(paso.pregunta)}</b></p>
         <div class="llamada-opciones">
           ${paso.opciones.map((o, k) => `<button class="btn claro ancho" onclick="UI.responderLlamada(${k})">${esc(o.texto)}</button>`).join('')}
         </div>
       </div>`, true);
  },

  responderLlamada(k) {
    const ll = UI.llamada;
    if (!ll || ll.respondida) return;                       // un solo clic por pregunta
    ll.respondida = true;
    const paso = LLAMADAS.pasos[ll.i], op = paso.opciones[k];
    if (op.ok) { ll.aciertos++; sonidos.clic(); } else sonidos.mal();
    const ultimo = ll.i === LLAMADAS.pasos.length - 1;
    const reaccion = op.ok ? 'Don Anselmo respira aliviado un momento.' : 'Don Anselmo grita: «¡Eso no me lo creo!».';
    UI.ventana(esc(LLAMADAS.titulo), op.ok ? 'verde' : 'rojo',
      `<div class="llamada">
         <p class="llamada-preg">${op.ok ? '✅' : '❌'} ${esc(reaccion)}</p>
         <p class="llamada-explica"><b>Lo que le explicamos:</b> ${esc(paso.explica)}</p>
         <div class="pie"><button class="btn" onclick="UI.siguienteLlamada()">${ultimo ? 'Ver el desenlace' : 'Siguiente pregunta'}</button></div>
       </div>`, true);
  },

  finLlamada() {
    const ll = UI.llamada, bien = ll.aciertos >= LLAMADAS.aprueba, msg = bien ? LLAMADAS.bien : LLAMADAS.mal;
    UI.llamadaBien = bien;
    if (bien) { sonidos.gana(); lluviaConfeti(); } else sonidos.turno();
    UI.ventana(esc(msg.titulo), bien ? 'verde' : 'amarillo',
      `<div class="llamada">
         <p class="llamada-preg">${esc(msg.texto)}</p>
         <p class="ayuda">Aciertos: ${ll.aciertos} de ${LLAMADAS.pasos.length}. Hacen falta ${LLAMADAS.aprueba}.</p>
         <div class="pie"><button class="btn" onclick="UI.colgarLlamada()">Colgar</button></div>
       </div>`, true);
  },

  colgarLlamada() {
    if (UI.llamada) UI.llamada.activa = false;
    UI.llamadaAbierta = false;
    UI.cerrarCapas();
    UI.enviar({ a: 'llamada', calmado: !!UI.llamadaBien });
  }
});
