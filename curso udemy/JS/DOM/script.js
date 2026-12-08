// movendo-se pelo DOM
console.log(document.body)

console.log(document.body.childNodes[1].childNodes)

console.log(document.body.childNodes[1].childNodes[1].textContent)

// selecionando tags
const listItens = document.getElementsByTagName('li')
console.log(listItens)

// slecionando por id
const Title = document.getElementById('title')
console.log(Title)

// selecionando por classe
const product = document.getElementsByClassName('product')
console.log(product)

// selecionando por css

const productQuerry = document.querySelectorAll('.product')
console.log(productQuerry)

const mainContainer = document.querySelector('#main-container')
console.log(mainContainer)

// insert before
const p = document.createElement('p')
const header = Title.parentElement

header.insertBefore(p, Title)

// append child
const navLinks = document.querySelector('nav ul')

const li = document.createElement('li')
li.textContent = 'Novo li'

navLinks.appendChild(li)

// replace child
const h2 = document.createElement('h2')
h2.textContent = 'Meu novo titulo'
header.replaceChild(h2, Title)

// create textnode
const myText = document.createTextNode('Agora vamos colcoar mais um titulo')

console.log(myText)

const h3 = document.createElement('h3')
h3.appendChild(myText)
console.log(h3)

mainContainer.appendChild(h3)

// trabalhando com atributos
const primLink = navLinks.querySelector('a')

console.log(primLink)

primLink.setAttribute('href', 'https://www.google.com')

primLink.getAttribute('href')
primLink.setAttribute('target', '_blank')

// altura e largura
const footer = document.querySelector('footer')
console.log(footer.offsetWidth)
console.log(footer.offsetHeight)

// posiçao do elemento
const product1 = product[0]

console.log(product1.getBoundingClientRect())

// css com js
mainContainer.style.color = 'red'
mainContainer.style.backgroundColor = '#333'
mainContainer.style.paddingBottom = "15px"

// alterando estilo de varios elementos
for(const li of listItens) {
    li.style.backgroundColor = 'red'
}
