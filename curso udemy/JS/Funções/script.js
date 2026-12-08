// criando função
function minhaFuncao(){
    console.log('testando')
}

minhaFuncao()

const minhaFuncaoVariavel = function(){
    console.log("Função em variavel")
}

minhaFuncaoVariavel()

function funçãoComParametro(txt){
    console.log(`Imprimindo: ${txt}`)
}
funçãoComParametro("imprimindo algo")


// return
const a = 10
const b = 20
const c = 30
const d = 40

function soma(n1, n2){
    return n1 + n2
}

console.log(soma(a , c))

// escopo da função
let y = 10

function escopo(){
    let y = 20
    console.log(`Y dentro da função é: ${y}`)
}
 console.log(`Y fora da função é ${y}`)

 escopo()

//  escopo aninhado
let m = 10
function aninhado(){
let m = 20

if(true){
    let m = 30

    if(true){
        let m = 40
      console.log(m)
      } 

    console.log(m)
}
console.log(m)

}

console.log(m)

aninhado()

// arrow function
const arrow = () =>{
    console.log("Esta é uma arow function")
}
arrow()

const parImpar = (n) =>{
    if(n % 2 == 0){
        console.log(`O numero ${n} é par`)
        return
    } else {
        console.log(`O numero ${n} é impar`)
        return
    }
}

parImpar(5)
parImpar(10)

// mais sobre arrow function
const raizQuadrada = (x) => x * x
console.log(raizQuadrada(5))

// parametros opcionais
const multip = function(m, n){
    if(n == undefined){
        return m * 1
    } else {
        return m * n
    }
}
console.log(multip(10, 5))

const greeting = (nome) =>{
    if(!nome){
        console.log("Olá!")
        return
    }
    console.log(`Olá ${nome}`)
}

greeting()

// valor default
const customGreetin = (name, greet = "Olá") => {
    console.log(`${greet}, ${name}!`)
}
customGreetin("Yuri", "Bem vindo")

const repeat = (texto, repete = 2)=>{
    for(let i = 0; i < repete; i++){
        console.log(texto)
    }
}

repeat("Bom dia", 5)

// closure
function umaFuncao(){
    let txt = "alguma coisa"

    function display(){
        console.log(txt)
    }
    display()
}
umaFuncao()

const mult =(n)=>{
    return(m)=>{
        return n*m
    }
}

const c1 = mult(5)

const c2 = mult(10)

console.log(c1,c2)

console.log(c1(5))
console.log(c2(10))

// recursao
const ateDez = (n,m)=>{
    if(n<10){
        console.log("A funçao parou de se executar")
    } else {
        const x = n - m
        console.log(x)
        ateDez(x, m)
    }
}

ateDez(100, 7)

function fatorial(x){
    if(x === 0){
        return 1
    } else {
        return x * fatorial(x-1)
    }
}

console.log(fatorial(6))