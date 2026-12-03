const abecedario = "abcdefghijklmnopqrstuvwxyz";
let conjuntoCasillas = new Map();
let conjuntoMinas = new Set();
function crearCampo(col, fil, minas) {
    const arrayGrande = [];
    let casilla = "";
    let letrasMina;
    if (col < 1 || col > 26 || fil < 1 || fil > 26 || !Number.isInteger(col) || !Number.isInteger(fil)) {
        return "Error";
    }
    for (let i = 0; i < minas.length; i++) {
        letrasMina = minas[i].charAt(0);
        const abecedario2 = abecedario.slice(0, col);
        let numeroMina = minas[i].slice(1);
        if (!abecedario2.includes(letrasMina) || numeroMina < 1 || numeroMina > fil) {
            return "Error";
        }
        for (let i = 0; i < minas.length; i++) {
            conjuntoMinas.add(minas[i]);
        }



    }

    for (let i = 0; i < col; i++) {
        const arrayPeque = [];
        for (let j = 0; j < fil; j++) {

            if (minas.includes(abecedario[i] + (j + 1))) {
                casilla = "*";
            }
            else {
                let cont = 0;
                if (conjuntoMinas.has(abecedario[i + 1] + (j + 1)/* casilla de arriba*/)) {
                    cont++;
                }
                if (conjuntoMinas.has(abecedario[i - 1] + (j + 1)/* casilla de abajo*/)) {
                    cont++;
                }
                if (conjuntoMinas.has(abecedario[i] + (j + 2)/* casilla derecha*/)) {
                    cont++;
                }
                if (conjuntoMinas.has(abecedario[i] + (j)/* casilla izquierda*/)) {
                    cont++;
                }
                casilla = ".";
                conjuntoCasillas.set(abecedario[i] + (j+1), cont);

            }
            arrayPeque.push(casilla);

        }
        arrayGrande.push(arrayPeque);
    }
    return arrayGrande;


}

function contarMinas(casilla, campo) {
    const letraCasilla = casilla.charAt(0);;
    const numeroCasilla = casilla.slice(1);
    const abecedario2 = abecedario.slice(0, campo.length);

    if (conjuntoMinas.has(casilla)) {
        return "Mina";
    }

    else {
        for (let i = 0; i < campo.length; i++) {
            if (!abecedario2.includes(letraCasilla) || numeroCasilla < 1 || numeroCasilla > campo[i].length) {
                return "Fuera de rango";
            }
            else {
                return conjuntoCasillas.get(casilla);
            }

        }

    }
}

const campo = crearCampo(3, 3, ["a2", "c3"]);
console.log(campo);
console.log(contarMinas("a1", campo));