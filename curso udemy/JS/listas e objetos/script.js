// arrays
const lista = [1, 2, 3, 4, 5]
console.log(lista)
console.log(typeof lista)

const lista2 = ['Yuri', 25]

const arrays = ["a", 'b', 'c', 'd']
console.log(arrays[0])

// propriedades
const numeros = [5, 3, 4]
console.log(numeros.length)
console.log(numeros['length'])

// metodos
const outrosNumeros = [1, 2, 3]

const todosNumeros = numeros.concat(outrosNumeros)

console.log(todosNumeros)

const text = 'algum texto'
console.log(text.toUpperCase())
console.log(text.indexOf("g"))

// objetos
const pessoa = {
    nome: 'Yuri',
    idade: 25,
    trabalho: 'eletricista',
}

console.log(pessoa.nome)
console.log(pessoa.nome.length)

// criando e deletando propriedades
const carro = {
    motor: 2.0,
    marca: 'Toyota',
    modelo: 'Corolla',
    km: 20000
}

carro.portas = 4
console.log(carro)

delete carro.km
console.log(carro)

// mais sobre objetos
const obj = {
    a: 'teste',
    b: true
}
// console.log(obj instanceof Object)

const obj2 = {
    c:[]
}
Object.assign(obj2, obj)
// console.log(obj2)

// conhecendo melhos objetos
console.log(Object.keys(obj))
console.log(Object.keys(obj2))
console.log(Object.keys(carro))
console.log(Object.entries(carro))

// mutação
const a = {
    nome: 'Yuri'
}

const b = a

console.log(a)
console.log(b)

console.log(a === b)

a.idade = 25

console.log(a, b)

delete b.idade

console.log(a, b)

// loop em array
const users = ['Mateus', 'João', 'Pedro', 'Miguel']
for(let i = 0; i < users.length; i++){
    console.log(`Listando o usuário: ${users[i]}`)
}

// push e pop
const array=['a', 'b', 'c']
array.push('d')
console.log(array)
array.pop()
const itemRemovido = array.pop()
console.log(itemRemovido)
console.log(array)

array.push('z', 'x','z')
console.log(array)

// shift e unshift
const letras = ['a', 'b', 'c']
const letra = letras.shift()

console.log(letra)
console.log(letras)

letras.unshift('p', 'q', 'r')
letras.unshift('z')
console.log(letras)

// indexof e lastindexof
const elementos = ['Morango', 'Maçã', 'Abacaxi', 'pêra', 'Abacaxi']
console.log(elementos.indexOf('Maçã'))
console.log(elementos.indexOf('Abacaxi'))

console.log(elementos.lastIndexOf('Abacaxi'))

// slice

const slice = ["a", 'b', 'c', 'd', 'e', 'f']

const subSlice = slice.slice(2, 4)

console.log(slice)

// foreach
const nums = [1, 2, 3, 4, 5]

nums.forEach((numero)=>{
    console.log(`O numero é ${numero}`)
})

const posts = [
    {title: 'Primeiro post', category: 'PHP'},
    {title: 'segundo post', category: 'Javascript'},
    {title: 'terceiro post', category: 'Python'}
]

posts.forEach((post) => {
    console.log(`Exibindo post: ${post.title}, da categoria: ${post.category}`)
})

// includes
const marcas = ['BMW', 'VW', 'Fiat']

console.log(marcas.includes('KIA'))

if(marcas.includes('Fiat')){
    console.log("Há carros da marca Fiat")
}

// reverse
const reverse = [1, 2, 3, 4, 5]

reverse.reverse()

console.log(reverse)

// trim
const trim = '   testando \n'

console.log(trim)
console.log(trim.trim())

// padstart
const testePad = '1'

const novoNum = testePad.padStart(4, '0')

console.log(novoNum)

const testeEnd = novoNum.padEnd(10, '0')
console.log(testeEnd)

// split
const frase = 'O rato roeu a roupa do rei de Roma'
const arrayFrase = frase.split(' ')
console.log(arrayFrase)

// join
const fraseJunta = arrayFrase.join(' ')
console.log(fraseJunta)

const itensCompra = ['Mouse', 'Teclado', 'Monitor']
const fraseCompra = `Precisamos comprar ${itensCompra.join(', ')}`
console.log(fraseCompra)

// repeat
const palavra = 'Testando'

console.log(palavra.repeat(5))

// rest operator
const somaInfin = (...num) =>{
    let total = 0

    for(let i = 0; i < num.length; i++){
        total += num[i]
    }
    return total
}

console.log(somaInfin(100, 20, 43, 607, 4584))

// for of
const somaInfin2 = (...nums) =>{
    let total = 0
     for(num of nums){
        total += num
     }
     console.log(total)
}
somaInfin2(1, 3, 454)

// destructuring
const userDetails = {
    firstName: 'Yuri',
    lastName: 'Moura',
    job: 'Eletricista'
}
const {firstName, lastName, job} = userDetails
console.log(`Meu nome é ${firstName}
     ${lastName}
      e trabalho como ${job}`)

// renomear variaveis
const {firstName: primeiroNome,
     lastName: sobreNome,
      job: Profissao} = userDetails

console.log(`Meu nome é ${primeiroNome}
     ${sobreNome}
      e trabalho como ${Profissao}`)

// destructuring em arrays
const minhaLista = ['Avião', 'Submarino', 'Carro']
const [veiculoA, veiculoB, veiculoC] = minhaLista

console.log(veiculoA, veiculoB, veiculoC)

// json
const myJson = 
'{"name": "Yuri", "age": 25, "skills": ["Python", "Javascript", "HTML", "CSS"]}'

// json para objeto e objeto para json

const myObject = JSON.parse(myJson)
console.log(myObject)