// metodos
const animal = {
    nome: 'Bob',
    latir: function() {
        console.log('au au')
    }
}

console.log(animal.nome)
animal.latir()

// aprofundando em metodos
const pessoa = {
    nome: 'Yuri',

    getNome: function(){
        return this.nome
    },

    setNome: function(novoNome){
        this.nome = novoNome

    }
}

console.log(pessoa.nome)
console.log(pessoa.getNome())
pessoa.setNome('Kauane')
console.log(pessoa.getNome())

// prototype
const text = 'asd'
console.log(Object.getPrototypeOf(text))

const bool = true
console.log(Object.getPrototypeOf(bool))

// mais prototype
const myObject = {
    a: 'b'
}
const myObject2 = Object.create(myObject)
console.log(myObject2)

// clases basicas
const cachorro = {
    raca: null,
    patas: 4
}

const pastorAlemao = Object.create(cachorro)
pastorAlemao.raca = 'Pastor Alemão'
console.log(pastorAlemao.patas)

const bulldog = Object.create(cachorro)
bulldog.raca = 'Bulldog'
console.log(bulldog)

// funçao construtora
function criarCachorro(nome, raca){
    const cachorro = Object.create({})

    cachorro.nome = nome
    cachorro.raca = raca
    return cachorro
}

const bob = criarCachorro('Bob', 'Vira lata')
console.log(bob)

// funçoes como classe
function Cachorro(nome, raca){
    this.nome = nome
    this.raca = raca
}
const husky = new Cachorro("Ozzy", "Husky")
console.log(husky)

// metodos na funçao construtora
Cachorro.prototype.uivar = function(){
    console.log("Auuuuu!")
}
husky.uivar()

// classes es6
class CachorroClasse{
    constructor(nome, raca){
        this.nome = nome
        this.raca = raca
    }
}

const bilu = new CachorroClasse('Bilu', 'Pinscher')

console.log(bilu)

// mais classes
class Caminhao{
    constructor(eixos, cor){
        this.eixos = eixos
        this.cor = cor
    }
    descreverCaminhao(){
        console.log(`Este caminhão tem ${this.eixos} eixos e é da cor ${this.cor}`)
    }
}

const scania = new Caminhao(6, 'Vermelha')

console.log(scania)

Caminhao.prototype.motor = 4.0

const c3 = new Caminhao(6, 'Azul')

console.log(c3.motor)

// override
class Humano {
    constructor(nome, idade){
        this.nome = nome
        this.idade = idade
    }
}
const yuri = new Humano('Yuri', 25)
console.log(yuri)

Humano.prototype.idade = 'não definida'
console.log(yuri.idade)
console.log(Humano.prototype.idade)

//symbol
class Aviao {
    constructor(marca,turbinas){
        this.marca = marca
        this.turbinas = turbinas
    }
}

const asas = Symbol()
const pilotos = Symbol()

Aviao.prototype[asas] = 2
Aviao.prototype[pilotos] = 3

const boeing = new Aviao('Boeing', 10)

console.log(boeing)

console.log(boeing[asas])

// getter e setters
class Post{
    constructor(titulo, descricao, tags){
        this.titulo = titulo
        this.descricao = descricao
        this.tags = tags
    }
    get exibirTitulo(){
        return `Você está lendo: ${this.titulo}`
    }
    set adicionarTags(tags){
        const tagsArray = tags.split(', ')
        this.tags = tagsArray
    }
}

const myPost = new Post("Algum post", "É um post sobre programação")
console.log(myPost)

console.log(myPost.exibirTitulo)

myPost.adicionarTags = 'programacao, javascript, Js'
console.log(myPost)

// herança
class Mamifero {
    constructor(patas){
        this.patas = patas
    }
}

class Lobo extends Mamifero {
    constructor(patas, nome){
        super(patas, patas)
        this.nome = nome
    }
}

const shark = new Lobo(4, 'shark')
console.log(shark)

// instance of
 console.log(shark instanceof Lobo);

 console.log(Lobo instanceof Mamifero)