// selecao dos elementos
const area = document.querySelector(".text-area")
const botoesNumeros = document.querySelectorAll(".normal")
const botoesOperadores = document.querySelectorAll(".operadores")
const ponto = document.querySelector("#ponto")
const igualidade = document.querySelector("#igual")

// variaveis globais

let operadorAtual = ""
let operador = null
let valorAnterior = ""
let calculando = false

// funcoes

function actualizaArea() {
    area.value = operadorAtual;
}

function inseritNumero(evento) {
    if (calculando) {
        operadorAtual = evento.target.textContent;
        calculando = false;
    }else {
        operadorAtual += evento.target.textContent;
    }
    actualizaArea();                                             
}


// eventos

botoesNumeros.forEach((botao) => botao.addEventListener("click", inseritNumero));
