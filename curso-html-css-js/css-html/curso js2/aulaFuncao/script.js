function imprimirConsole(){
    console.log("Ola mundo!")
}

//imprimirConsole()

function imprimirNumero(num){   
    console.log(num)
}

//imprimirNumero(5)


const numeroAleatorio = function(){
    console.log(Math.random())
}

//numeroAleatorio()

function multiplicar(x, y, z){
    return x * y * z
}
//console.log(multiplicar(2, 3, 4))

const mult = multiplicar(5, 6, 7)

//console.log(mult)

function habilitaçao(idade, cnh){
    if (idade >= 18 && cnh == true){
        console.log('Pode dirigir!')
    } 
    else {
        console.log('Nao pode dirigir!')
    }
}

habilitaçao(25, false)