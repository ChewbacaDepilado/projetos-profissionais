// variaveis
let nome = "Yuri"
console.log(nome)

nome = "Yuri Moura"
console.log(nome)

const idade = 25
console.log(idade)

// idade = 26
// console.log(idade)

// mais sobre variaveis
// let 2teste = "invalido"
// let @teste = "invalido"
let a = 10, b = 20, c = 30
console.log(a, b, c)

const nomecompleto = "Yuri Moura"
const nomeCompleto = "Kauane Rodrigues"
console.log(nomeCompleto, nomecompleto)

let _teste = 'ok'
let $teste = "ok"
console.log($teste, _teste)

// prompt
// const age = prompt("Digite a sua idade:")
// console.log(`Você tem ${age} anos`)

// alert
// alert("testando")
// const z = 10
// alert(`O numero é ${z}`)

// math
console.log(Math.max(5, 2, 1, 10))
console.log(Math.floor(5.14))
console.log(Math.ceil(5.14))

// console
console.error("erro!")
console.warn("aviso!!")

// if e else
const m = 10

if(m < 5){
    console.log('M é maior que 5!')
} else{
    console.log('M é menor que 5')
}

const loggedin = false
if(loggedin){
    console.log("esta autenticado")
} else {
    console.log("nao esta autenticado")
}

// else if
if(1 > 2){
    console.log("teste")
} else if (2 > 3){
    console.log("teste 2")
} else if(5 > 1){
    console.log("Agora sim")
}

const userName = "Yuri"
const userAge = 25

if(userName === "Joao"){
    console.log("Bem vindo Joao!")
} else if(userName === "Yuri" && userAge === 25){
    console.log("Olá Yuri, você tem 25 anos!")
} else{
    console.log("Nenhuma condição aceita!")
}

// estruturas de repetição while
let p = 0
 while(p < 5){
    console.log(`Repetindo ${p}`)
    p = p + 1
 }

//  do while
let o = 10
do {
    console.log(`O valor de o ${o}`)
    o--
} while (o > 1)

// for
for(let t = 0; t < 10; t++){
    console.log("repetindo algo")
}
let r = 10
for(r;r > 0; r--){
    console.log(`Diminuindo ${r}`)
}

// indetação
for(let u = 0; u < 10; u++){
    if(u * 2 > 10){
        console.log(`Maior que 10! ${u}`)
    } else {
        if(u / 2 === 0){
            console.log("Deu 0")
        }
    }
}

// break
for(let g = 20; g > 10; g--){
    console.log(`O valor de g é: ${g}`)
    if(g === 12){
        console.log("O G é 12!")
        break
    }
}

// continue
for(let s = 1; s < 10; s++){
    if(s % 2 === 0){
        console.log("Numero par!")
        continue
    }
    console.log(s)
}

// switch
const job = "eletricista"

switch(job){
    case "programador":
        console.log("voce é um programador")
        break
    case "advogado":
        console.log("voce é um advogado")
        break
    case "engennheiro":
        console.log("voce é um ngenheiro")
        break
    default: 
    console.log("profissao nao encontrada!")
}
// sempre colocar o break!!!