const ima = document.getElementById("imagem")
const voltar = document.getElementById("ligar")
const trocar = document.getElementById("desligar")

function trocaIma(){
    ima.src = 'imgs/desligada.jpg'
     voltar.style.display= 'block'
     trocar.style.display= 'none'
}

function voltaIma (){
    ima.src = 'imgs/ligada.jpg'
    trocar.style.display= 'block'
    voltar.style.display= 'none'
   
}

function dploclic(){
    ima.src = 'imgs/quebrada.jpg'
}
trocar.addEventListener('click', trocaIma)
voltar.addEventListener('click', voltaIma)
ima.addEventListener('mouseover', trocaIma)
ima.addEventListener('mouseleave', voltaIma)
ima.addEventListener('dblclick', dploclic)