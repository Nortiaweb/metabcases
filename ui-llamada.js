/*
 * Minijuego de llamadas (caso 2). Se abre cuando tu ficha cae en una casilla de C.llamadas.
 * Es solo de pantalla: no envía nada al anfitrión ni cambia la partida.
 */
Object.assign(UI, {
  /* Detecta si una de tus fichas acaba de entrar en una casilla de llamada. */
  revisarLlamada() {
    const yo = UI.yo();
    if (!yo || !C.llamadas) return;
    const previa = UI.posPrevia || {}, nueva = {};
    C.animales.forEach(an => {
      const p = yo.pos[an.id];
      const k = p && p.tipo === 'celda' ? p.r + ',' + p.c : null;
      nueva[an.id] = k;
      const llegada = UI.posPrevia && k && previa[an.id] !== k;
      const esLlamada = k && C.llamadas.some(([r, c]) => r + ',' + c === k);
      if (llegada && esLlamada && !UI.llamadaAbierta) {
        UI.llamadaAbierta = true;
        setTimeout(() => UI.iniciarLlamada(), 900);
      }
    });
    UI.posPrevia = nueva;
  },

  iniciarLlamada() {
    UI.llamada = { pasos: LLAMADAS.elegirPasos(), i: 0, aciertos: 0 };
    UI.mostrarPasoLlamada();
  },

  mostrarPasoLlamada() {
    const ll = UI.llamada, paso = ll.pasos[ll.i];
    UI.ventana(esc(LLAMADAS.titulo), 'amarillo',
      `<div class="llamada">
         <div class="llamada-quien">📞 <b>${esc(LLAMADAS.nombre)}</b> · pregunta ${ll.i + 1} de ${LLAMADAS.pasos}</div>
         <p class="llamada-habla">«${esc(paso.habla)}»</p>
         <p class="llamada-preg"><b>${esc(paso.pregunta)}</b></p>
         <div class="llamada-opciones">
           ${paso.opciones.map((o, k) => `<button class="btn claro ancho" data-op="${k}">${esc(o.texto)}</button>`).join('')}
         </div>
       </div>`, true);
    document.querySelectorAll('#capas [data-op]').forEach(b => b.addEventListener('click', () => UI.responderLlamada(+b.dataset.op)));
  },

  responderLlamada(k) {
    const ll = UI.llamada, paso = ll.pasos[ll.i], op = paso.opciones[k];
    if (op.ok) { ll.aciertos++; sonidos.clic(); } else sonidos.mal();
    const ultimo = ll.i === LLAMADAS.pasos - 1;
    const cuerpo = `<div class="llamada">
        <p class="llamada-preg">${op.ok ? '✅' : '❌'} ${esc(op.reaccion)}</p>
        <p class="ayuda">${esc(paso.explica)}</p>
        <div class="pie"><button class="btn" id="llamadaSig">${ultimo ? 'Ver el desenlace' : 'Siguiente pregunta'}</button></div>
      </div>`;
    UI.ventana(esc(LLAMADAS.titulo), op.ok ? 'verde' : 'rojo', cuerpo, true);
    $('llamadaSig').addEventListener('click', () => {
      ll.i++;
      if (ll.i < LLAMADAS.pasos) UI.mostrarPasoLlamada(); else UI.finLlamada();
    });
  },

  finLlamada() {
    const ll = UI.llamada, bien = ll.aciertos >= LLAMADAS.aprueba, msg = bien ? LLAMADAS.bien : LLAMADAS.mal;
    if (bien) { sonidos.gana(); lluviaConfeti(); } else sonidos.turno();
    UI.ventana(esc(msg.titulo), bien ? 'verde' : 'amarillo',
      `<div class="llamada"><p class="llamada-preg">${esc(msg.texto)}</p>
         <p class="ayuda">Aciertos: ${ll.aciertos} de ${LLAMADAS.pasos}. Hacen falta ${LLAMADAS.aprueba} para tranquilizarle.</p>
         <div class="pie"><button class="btn" onclick="UI.cerrarLlamada()">Colgar</button></div></div>`, true);
  },

  cerrarLlamada() { UI.llamadaAbierta = false; UI.cerrarCapas(); }
});
