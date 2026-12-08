let nome = document.querySelector('.nome')
let personagem = document.querySelector('.personagem')

function escolherPersonagem(nomePersonagem, imagemPersonagem) {
    nome.innerHTML = nomePersonagem
    personagem.src = imagemPersonagem

    if(nomePersonagem == 'Jason'){
        nome.style.color = '#00b2c9'
        
    } else if(nomePersonagem == 'CJ'){
        nome.style.color = '#7ed37e'
    } else if (nomePersonagem == 'Lucia'){
        nome.style.color = '#ff3cac'
    }
} 
