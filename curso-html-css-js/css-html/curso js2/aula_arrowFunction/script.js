let consoleTeste = () => {
    console.log('Teste')
}

//consoleTeste()

let soma = (x, y) => {
    return x + y
}

//console.log(soma(1, 2))

let raizQuadrada = x => x * x

//console.log(raizQuadrada(2))

let nomeIdade = (nome, idade) => {
    if (idade === undefined){
        console.log(`Seu nome é ${nome}`)
    } else {
        console.log(`Seu nome é ${nome} e sua idade é ${idade}`)
    }
}

//nomeIdade('Yuri')
//nomeIdade('Yuri', 18)


function repetirFrase (frase, n = 2){
    for (let i = 0; i <= n; i++){
        console.log(`${frase} numero ${i}`)
    }
}

//repetirFrase('Ola')


function expo (num, exp = 2){
    console.log(Math.pow(num, exp))
}

expo(2)
expo(2, 3)