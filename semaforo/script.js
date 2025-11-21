const imagems = document.querySelector("#imagem")
const botoes = document.querySelector(".botoes")
let corIndex = 0
let intervalID = null


const trafego = (event) =>{
    stopAutomatic()
    ligar[event.target.id]()
    
}

const nestIndex = () =>
    corIndex = corIndex < 2 ? ++corIndex : 0


const mudarCor = () =>{
    const cores = ['btn1', 'btn2', 'btn3']
    const cor = cores[corIndex]
    ligar[cor]()
    nestIndex()
}
    
const stopAutomatic = () =>{
    clearInterval(intervalID)
}
const ligar ={
    'btn1': () => imagems.src = 'imgs/amarelo.png', 
    'btn2': () => imagems.src = 'imgs/vermelho.png',
    'btn3': () => imagems.src = 'imgs/verde.png',
    'btn4':     () => intervalID = setInterval (mudarCor, 1000)
}

botoes.addEventListener('click', trafego)