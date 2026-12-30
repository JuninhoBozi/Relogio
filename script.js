var horas = window.document.getElementById('horas')
var minutos = window.document.getElementById('minutos')
var segundos = window.document.getElementById('segundos')
var imagem = window.document.querySelector('img')
var body = window.document.querySelector('body')

function relogioAtualizado() {
    //consulta de horário
    var agora = new Date()
    var hora = agora.getHours()
    var minuto = agora.getMinutes()
    var segundo = agora.getSeconds()
    
    //Atualiza a hora no HTML
    horas.innerHTML = hora.toString().padStart(2, '0')
    minutos.innerHTML = minuto.toString().padStart(2, '0')
    segundos.innerHTML = segundo.toString().padStart(2, '0')

    //Verificação de período
    if (hora >= 6 && hora < 12) {
        imagem.src = "image/morning.webp"
        body.style.backgroundColor = '#c0ba62da'
    }
    else if (hora >= 12 && hora < 19) {
        imagem.src = "image/sunset.webp"
        body.style.backgroundColor = '#F19433'
    } else {
        imagem.src = "image/night.webp"
        body.style.backgroundColor = '#35628C'
    }
}
relogioAtualizado()
setInterval(relogioAtualizado, 1000)