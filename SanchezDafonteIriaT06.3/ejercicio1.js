const texto = document.querySelector('#texto');
const botonA = document.querySelector('#botonA');
const botonE = document.querySelector('#botonE');
const botonI = document.querySelector('#botonI');
const botonO = document.querySelector('#botonO');
const botonU = document.querySelector('#botonU');

botonA.addEventListener('click', () => {
  let resultado = '';
  for (let i = 0; i < texto.textContent.length; i++) {
    const letra = texto.textContent[i];
    if (letra !== 'a' && letra !== 'A') {
      resultado = resultado + letra;
    }
  }
  texto.textContent = resultado;
});

botonE.addEventListener('click', () => {
  let resultado = '';
  for (let i = 0; i < texto.textContent.length; i++) {
    const letra = texto.textContent[i];
    if (letra !== 'e' && letra !== 'E') {
      resultado = resultado + letra;
    }
  }
  texto.textContent = resultado;
});

botonI.addEventListener('click', () => {
  let resultado = '';
  for (let i = 0; i < texto.textContent.length; i++) {
    const letra = texto.textContent[i];
    if (letra !== 'i' && letra !== 'I') {
      resultado = resultado + letra;
    }
  }
  texto.textContent = resultado;
});

botonO.addEventListener('click', () => {
  let resultado = '';
  for (let i = 0; i < texto.textContent.length; i++) {
    const letra = texto.textContent[i];
    if (letra !== 'o' && letra !== 'O') {
      resultado = resultado + letra;
    }
  }
  texto.textContent = resultado;
});

botonU.addEventListener('click', () => {
  let resultado = '';
  for (let i = 0; i < texto.textContent.length; i++) {
    const letra = texto.textContent[i];
    if (letra !== 'u' && letra !== 'U') {
      resultado = resultado + letra;
    }
  }
  texto.textContent = resultado;
});
