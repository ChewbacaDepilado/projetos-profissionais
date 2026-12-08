// adicionando eventos
const btn = document.querySelector('#mybutton')

btn.addEventListener('click', function(){
    console.log('clicou aqui!')
})

// removendo evento
const secondBtn = document.querySelector('#btn')

function imprimir(){
    console.log('teste')
}

secondBtn.addEventListener('click', imprimir)

const thirdBtn = document.querySelector('#outroBtn')

function remover()
{
    console.log('evento removido')
    secondBtn.removeEventListener('click', imprimir)
}

thirdBtn.addEventListener('click', remover)

// argumento do evento
const myTitle = document.querySelector('#myTitle')

myTitle.addEventListener('click', (event) => {
    console.log(event)
    console.log(event.srcElement)
    console.log(event.offsetX)
    console.log(event.pointerType)
    console.log(event.target)
})

//propagação
const containerBtn = document.querySelector('#btn-container')

const btnInside = document.querySelector('#div-btn')

containerBtn.addEventListener('click', ()=>{
    console.log('evento 1')
})

btnInside.addEventListener('click', (e)=> {
    e.stopPropagation()
    console.log('evento 2')
})

// removendo evento padrão
const a = document.querySelector('a')

a.addEventListener('click', (e)=>{
    e.preventDefault()

    console.log('Não alterou a página')
})

// eventos de tecla
document.addEventListener('keyup', (e) =>{
    console.log(`Soltou a tecla ${e.key}`)
})

document.addEventListener('keydown', (e) =>{
    console.log(`Apertou a tecla ${e.key}`)
})

// outros eventos do mouse
const mouse = document.querySelector('#mouse')

mouse.addEventListener('mousedown', ()=>{
    console.log('pressionou o botão')
})

mouse.addEventListener('mouseup', ()=>{
    console.log('soltou o botão')
})

mouse.addEventListener('dblclick', ()=>{
    console.log('clique duplo')
})

// movimento do mouse
document.addEventListener('mousemove', (e)=>{
    // console.log(`No eixo x: ${e.x}`)
    // console.log(`No eixo y: ${e.y}`)
})

// evento por scroll
window.addEventListener('scroll', ()=>{
    if(window.pageYOffset > 200){
        console.log('passamos de 200px')
    }
})

// evento foco
const input = document.querySelector('#my-input')
input.addEventListener('focus',()=>{
    console.log('entrou no input')
})


input.addEventListener('blur',()=>{
    console.log('saiu no input')
})

// eventos de carregamento
// window.addEventListener('load', ()=>{
//     console.log('A página carregou!')
// })

// window.addEventListener('beforeunload',(e)=>{
//     e.preventDefault()
//     e.returnValue = "Teste"
// })

// debounce
const debounce = (f, delay) =>{
    let timeout

    return(...arguments)=>{
        if(timeout){
            clearTimeout(timeout)
        }
        timeout = setTimeout(() => {
            f.apply(arguments)
        },delay);
    }
}

// window.addEventListener('mousemove', ()=>{
//     console.log('executando evento')
// })

window.addEventListener('mousemove', debounce(()=>{
    console.log('executando a cada 400ms')
}, 400))