function crearCampo(col, fil, minas) {
    const abecedario = "abcdefghijklmnopqrstuvwxyz";
    const arrayGrande = [];
    let casilla = "";
    let letrasMina;
    if(col < 1 || col > 26 || fil < 1 || fil > 26 || !Number.isInteger(col) || !Number.isInteger(fil)){
        return "Error";
    }
    for (let i = 0; i < minas.length; i++) {
        letrasMina = minas[i].charAt(0);
        const abecedario2 = abecedario.slice(0, col);
        let numeroMina = minas[i].slice(1);
        if (!abecedario2.includes(letrasMina) || numeroMina < 1 || numeroMina > fil) {
            return "Error";
        }
       
        

    }
    
            for (let i = 0; i < col; i++) {
                const arrayPeque = [];
                for (let j = 0; j < fil; j++) {

                    if (minas.includes(abecedario[i] + (j + 1))) {
                        casilla = "*";
                    }
                    else casilla = ".";
                    arrayPeque.push(casilla);

                }
                arrayGrande.push(arrayPeque);
            }
            return arrayGrande;


}

console.log(crearCampo(3, 4, ["a1", "c3"]));