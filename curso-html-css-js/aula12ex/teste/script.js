function verificar() {
    var sex = document.getElementsByName('sex')
    var resposta = document.getElementById('res')
    var genero = ''
    if (sex[0].checked) {
        genero = 'Macho'
        resposta.innerHTML = `Detectamos um cabra macho!!`
        document.body.style.background = '#B22222'
    } else {
        genero = 'Baitola'
        resposta.innerHTML = `Detectamos um baitola!`
        document.body.style.background = '#C71585'
    }
} 
