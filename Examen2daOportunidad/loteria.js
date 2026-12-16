function analizarDecimo(decimoString) {
    decimoString = decimoString.trim();
    const decimoStringReemplazar = decimoString.replace(/[.,;:!?¡¿"'()-]/g, "")
    const sepSinReemplazar = decimoString.split(" ");
    const sep = decimoStringReemplazar.split(" ");
    let numero = sep[0];
    const numeroNumber = Number(numero);
    let decimos;
    let decimoVacio = false;

    if (sep[1] === "" || sep[1] === undefined || (sep[1].charAt(0) !== "x" && sep[1].charAt(0) !== "X")) {
        decimos = "1";
        decimoVacio = true;
    }
    else {
        decimos = sepSinReemplazar[1];
    }
    const reintegro = numero.charAt(numero.length - 1);

    console.log(numero);
    if (Number.isNaN(numeroNumber) || numero < 0 || numero > 9999) {
        return "Error";
    }

    if (decimoVacio == true) {
        decimos = Number(decimos);
    }
    else {
        decimos = decimos.slice(1, decimos.length);
        decimos = Number(decimos);
    }
    if (decimos < 1 || decimos > 10 || !Number.isInteger(decimos)) {
        return "Error";
    }

    else {
        if (numero.length < 5) {
            if (numero.length === 4) {
                numero = "0" + numero;
            }
            else if (numero.length === 3) {
                numero = "00" + numero;
            }
            else if (numero.length === 2) {
                numero = "000" + numero;
            }
            else if (numero.length === 1) {
                numero = "0000" + numero;
            }
        }
        const decimo = {
            numero: numero,
            decimos: decimos,
            reintegro: reintegro
        }

        return decimo;

    }


}

function comprobarDecimos(primerPremio, ...decimos) {
    const res = [];
    if (decimos.length < 1) {
        return "Error";
    }
    else {


        for (let i = 0; i < decimos.length; i++) {
            if (decimos[i] === "Error") {
                continue;
            }
            else { res.push(decimos[i]); }
        }
    }

    if(res.length === 0){
        return "Error";
    }
    else return res;


}
