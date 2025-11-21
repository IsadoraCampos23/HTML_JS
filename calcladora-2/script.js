'use Strict'

//celecinando os elementos
const display = document.querySelector(".display")
const num = document.querySelectorAll('[id*= tecla]')
const operadores = document.querySelectorAll('[id*= operador]')
let novoNumero = true
let operador
let numeroAnterior

// funçao inseir numeros na calculadora
const inserirNumero = (evento) => {
    if(novoNumero){
        display.textContent = evento.target.textContent
        novoNumero = false
    } else{
        display.textContent += evento.target.textContent
    }
}
    
num.forEach ( n => 
    n.addEventListener('click', inserirNumero)
)
// funçao calculos 

const operacaoPendente = () => {
   return operador !== undefined
}
const calcular = () => {
    if (operacaoPendente()) {
        const numeroAtual = parseFloat(display.textContent);
        novoNumero = true;
        let res;
        switch (operador) {
            case '+':
                res = numeroAnterior + numeroAtual;
                break;
            case '-':
                res = numeroAnterior - numeroAtual;
                break;
            case '*':
                res = numeroAnterior * numeroAtual;
                break;
            case '/':
                res = numeroAtual !== 0 ? numeroAnterior / numeroAtual : 'Erro';
                break;
            default:
                return;
            }
            display.textContent = res;
            operador = undefined;
        }
    }

    document.getElementById('igual').addEventListener('click', calcular)

// funçao selecionar operadores
const selecionarOperador = (evento) =>{
    if (!novoNumero){
        calcular()
        novoNumero = true
        operador = evento.target.textContent
        numeroAnterior = parseFloat(display.textContent)
    }
}
operadores.forEach ( opera => opera.addEventListener('click', selecionarOperador))

// funçao limparDisplay
const limparDisplay = () =>{
    display.textContent = ''
}
document.getElementById('limparDisplay').addEventListener('click', limparDisplay)

// funçao limparNumero
const limparNumero = () =>{

}

document.getElementById('limparCalc').addEventListener('click', limparNumero)

// funçao limparCalculo
const limparCalculo = () =>{
    limparDisplay()
    operador = undefined
    novoNumero = true
    numeroAnterior = undefined
}

document.getElementById("limparCalc").addEventListener('click', limparCalculo)


// funçao backspace 
const Backspace = () =>{
    display.textContent = display.textContent.slice(0, -1)
}

document.getElementById("backspace").addEventListener('click', Backspace)

// funçao do btn mais ou menos apartir daqi tem erro
const BtnMaisMenos = () =>{
    display.textContent = parseFloat(display.textContent) * -1;
}

document.getElementById("maismenos").addEventListener('click', BtnMaisMenos)



// funçao do btn ponto 
const existeDecimal = () => display.textContent.indexOf('.') !== -1

const existeValor = () => display.textContent.length > 0

const inserirDecial = () => {
    if (!existeDecimal()) {
        if (existeValor()) {
            display.textContent += '.';
        } else {
            display.textContent = '0.';
        }
    }
}
document.getElementById("ponto").addEventListener('click', inserirDecial)