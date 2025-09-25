const soma = (a, b) => a + b;

const subtracao = (a, b) => a - b;

const multiplicacao = (a, b) => {
    const calculo = a * b;
    if(a <0 && b < 0) {
        -(a) * -(b)
        
    }
    return a * b
}

const divisao = (dividendo, divisor) => {
    if(divisor == 0) {
        throw new Error ("Divisor Inválido")
    }

    return dividendo / divisor
};




module.exports = {
    soma, 
    subtracao,
    multiplicacao,
    divisao

}