function gerar() {
    var jotext = document.getElementById('jotext')
    var res = document.getElementById('res')
    if (jotext.value.length == 0) {
        alert('[ERRO] Nada foi digitado, digite algo por favor!')
        return
        
    }else {
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        var video = document.getElementById('video')
        video.setAttribute('id', 'video')
        if (jotext.value === 'jonathan') {
            img.setAttribute('src', 'jojo01.png')
            video.setAttribute('src', 'jojoop2.mp4')
            document.body.style.backgroundColor = 'SlateBlue'
        } else if (jotext.value === 'joseph') {
            img.setAttribute('src', 'jojo02.png')
            document.body.style.backgroundColor = 'RoyalBlue'
        } else if (jotext.value === 'jotaro') {
            img.setAttribute('src', 'jojo03.png')
            document.body.style.backgroundColor = 'SlateGray'
        } else if (jotext.value === 'josuke') {
            img.setAttribute('src', 'jojo04.png')
            document.body.style.backgroundColor = 'DarkViolet'
        } else if (jotext.value === 'giorno') {
            img.setAttribute('src', 'jojo05.png')
            document.body.style.backgroundColor = 'Orange'
        } else if (jotext.value === 'jolyne') {
            img.setAttribute('src', 'jojo06.png')
            document.body.style.backgroundColor = 'DarkGreen'
        } else if (jotext.value === 'johnny') {
            img.setAttribute('src', 'jojo07.png')
            document.body.style.backgroundColor = 'SkyBlue'
        } else if (jotext.value === 'josuke pt 8') {
            img.setAttribute('src', 'jojo08.png')
            document.body.style.backgroundColor = 'DarkGray'
        }
    }
    res.style.textAlign = 'center'
    res.innerHTML= `Detectamos um jojo, ele é ${jotext.value}`
    res.appendChild(img)
    jotext.value = ''
    jotext.focus()
}