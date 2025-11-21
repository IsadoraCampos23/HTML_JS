'use strict'

const formatarDigitos = (digito) => `0${digito}`.slice(-2)

const atualizar = (tempo) =>{
    const segundos = document.getElementById("segundos")
    const minutos = document.getElementById("minutos")
    const horas = document.getElementById("horas")
    const dias = document.getElementById("dias")

    const qdSegundos = tempo % 60
    const qdMinutos = Math.floor((tempo % (60 *60))/60)
    const qdHoras = Math.floor((tempo % (60 *60 *24))/ (60 *60))
    const qdDias = Math.floor(tempo / (60 *60 *24))

    segundos.textContent = formatarDigitos(qdSegundos)
    minutos.textContent = formatarDigitos(qdMinutos)
    horas.textContent = formatarDigitos(qdHoras)
    dias.textContent = formatarDigitos(qdDias)
}

const contagemRegressiva = (tempo) => {
    const  paparCntagem = () => clearInterval(id)
    const contar = () => {
        if (tempo ===0) {
            paparCntagem()
        }
        atualizar(tempo)
        tempo--
    }
    const id = setInterval(contar, 1000)

}

const tempoRestante = () =>{
    const dataEvento = new Date('2025-09-13 00:00:00')
    const hoje = Date.now()
    return Math.floor((dataEvento - hoje)/1000)
}

contagemRegressiva(tempoRestante())