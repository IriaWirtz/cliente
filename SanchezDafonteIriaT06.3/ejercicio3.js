const caja = document.querySelector('#caja');

document.addEventListener('keydown', (evento) => {
  const movimientos = {
    ArrowUp: { propiedad: 'top', delta: -10 },
    ArrowDown: { propiedad: 'top', delta: 10 },
    ArrowLeft: { propiedad: 'left', delta: -10 },
    ArrowRight: { propiedad: 'left', delta: 10 },
  };

  const movimiento = movimientos[evento.key];
  if (!movimiento) return;

  const valorActual = parseInt(caja.style[movimiento.propiedad]);
  caja.style[movimiento.propiedad] = (valorActual + movimiento.delta) + 'px';
});
