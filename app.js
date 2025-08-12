'use strict'

const botaoTrocarCor = document.getElementById('trocar-cor')
const botaoVermelho = document.getElementById('trocar-vermelho')

function trocarCor(){
    const cor = document.getElementById('cor').value
    document.documentElement.style.setProperty('--bg-color', cor)
}

function trocarVermelho (){
    const body = document.querySelector('body')
    body.classList.toggle('vermelho')

}

botaoTrocarCor.addEventListener('click',trocarCor)
botaoVermelho.addEventListener('click', trocarVermelho)