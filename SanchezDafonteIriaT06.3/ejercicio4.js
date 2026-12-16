const lista = document.querySelector('#nombres');
const botonAZ = document.querySelector('#az');
const botonZA = document.querySelector('#za');

const compararNombres = (a, b) => a.textContent.localeCompare(b.textContent);

function ordenar(invertir) {
  const elementos = [...lista.children];
  elementos.sort(compararNombres);
  if (invertir) elementos.reverse();
  elementos.forEach((elemento) => lista.append(elemento));
}

botonAZ.addEventListener('click', () => ordenar(false));
botonZA.addEventListener('click', () => ordenar(true));
