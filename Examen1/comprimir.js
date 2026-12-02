
const MapaCadenas = new Map();
function comprimirString(cadena){
    let cadenaComprimida = null;
      const MapaLetras = new Map();

    for (let i = 0; i < cadena.length; i++) {
        if(MapaLetras.has(cadena.charAt(i))){
            MapaLetras.set(cadena.charAt(i), MapaLetras.get(cadena.charAt(i))+1)
        }

        else if(cadena.charAt(i) === cadena.charAt(i+1))
            {MapaLetras.set(cadena.charAt(i), 1);
                cadenaComprimida ="";
            cadenaComprimida+=cadena.charAt(i);
            }
        
    }

    MapaCadenas.set(cadenaComprimida, cadena);
    return cadenaComprimida;

}

function descomprimirString(cadena){
     if(cadena === null){
        return "Error"
    }
    for(const [comprimida, original] of MapaCadenas){
        if(comprimida === cadena){
           return original;
        }
    }


}

const cadena = "hhhooollllaaa";

const comprimir = comprimirString(cadena);

console.log(comprimir);

const descomprimir = descomprimirString("hola");

console.log(descomprimir);