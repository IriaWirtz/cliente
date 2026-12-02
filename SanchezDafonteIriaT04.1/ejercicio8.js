const prompt = require('prompt-sync')();

const mapaPelis = new Map();

const numPelis = Number(prompt("Dime el número de peliculas: "));
const notaMinima = Number(prompt("Dame la nota mínima: "));

if(notaMinima > 10 || notaMinima < 0 || numPelis < 1 || Number.isNaN(numPelis) || Number.isNaN(notaMinima)){
    console.log("Entrada inválida");
}

else{

for (let i = 0; i < numPelis; i++) {
    let peliCompleta = prompt("Dame el titulo de la pelicula y su nota: ");
    let separar = peliCompleta.split(";");
    let titulo = separar[0];
    let nota = Number(separar[1]);
      if(separar.length != 2 || titulo.trim() == "" || nota > 10 || nota < 0 ){
       console.log("Entrada inválida");
       break;
    }
    else mapaPelis.set(titulo, nota);

    
}

function filtrarPelis(mapa){
    const copia = [...mapa];
    const minimo = copia.filter((p)=> p[1] >= notaMinima ).sort((a,b)=> b[1]-a[1]);


    return minimo;
}



if(filtrarPelis(mapaPelis).length > 0){
    console.log(filtrarPelis(mapaPelis));
}

else console.log("Ninguna película llega a la nota mínima");
}
