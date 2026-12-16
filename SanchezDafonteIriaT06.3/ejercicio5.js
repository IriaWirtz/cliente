const ranking = document.querySelector('#ranking');

ranking.addEventListener('click', (evento) => {
  const boton = evento.target.closest('.subir, .bajar');
  if (!boton) return;

  const li = boton.closest('li');
  const esSubir = boton.classList.contains('subir');
  const vecino = esSubir ? li.previousElementSibling : li.nextElementSibling;
  if (vecino === null) return;

  if (esSubir) {
    vecino.before(li);
  } else {
    vecino.after(li);
  }
});
