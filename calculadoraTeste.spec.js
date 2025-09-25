const {test, it, expect, describe} = require("@jest/globals");
const { subtracao, divisao, soma, multiplicacao } = require("./calculadora");

describe("Teste da calculadora com valor natural", () => {
    test("Deve retornar a soma de dois valores", () => {
        const esperado = 30;
        const retornado = soma(10, 20);
        expect(retornado).toBe(esperado);
    });

    it('Deve retornar a subtração de dois valores', () => {
        const esperado = 17;
        const retornado = subtracao(35, 18);
        expect(retornado).toBe(esperado)
    });
    it('Deve retornar a multiplicação de dois valores', () => {
        const esperado = 485;
        const retornado = multiplicacao(97, 5);
        expect(retornado).toBe(esperado)
    });

    it('Deve retornar erro ao realizar divisao por 0', () => {
        expect(() => divisao(10, 0)).toThrow('Divisor Inválido')
    });

    it('Deve retornar divisão de dois valores', () => {
        const esperado = 19;
        const retornado = divisao(95, 5);
        expect(retornado).toBe(esperado);
        expect(retornado).not.toBeNull();
    });
});

describe('Teste da calculadora com valor negativo', () => {
    it('Deve retornar a soma de dois valores', () => {
        const esperado = 10;
        const retornado = soma(-10, 20);
        expect(retornado).toBe(esperado);
    });

    it('Deve retornar a subtração de dois valores', () => {
        const esperado = -25;
        const retornado = subtracao(-10, 15);
        expect(retornado).toBe(esperado)
    });

    it('Deve retornar a multiplicação de dois valores', () => {
        const esperado = -60;
        const retornado = multiplicacao(-6, 10);
        expect(retornado).toBe(esperado)
    });

    it('Deve retornar divisão de dois valores', () => {
        const esperado = -0.8333333333333334;
        const retornado = divisao(10, -12);
        expect(retornado).toBe(esperado);
        expect(retornado).not.toBeNull();
        expect(retornado).not.toBeFalsy();

    });

});