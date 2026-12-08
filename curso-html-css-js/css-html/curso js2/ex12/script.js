//exercicio para contar de 0 a 10

// var num = 0

// while (num <= 10){
//     console.log(num)
//     num++
// }


//exercicio para contar de 100 a 50
// var num = 100

// while (num >= 50) {
//     console.log(num)
//     num --
// }


//exercicio para contar de 0 a 50 e dizendo qual é par e qual é impar
// for (num = 0; num <= 50; num++){
//     if (num % 2 == 0){
//         console.log(`O numero ${num} é par.`)
//     } else {
//         console.log(`O numero ${num} é impar.`)
//     }
// }


//verificar se um numero é primo
var num = 1
var divisoes = 0

for (let i = 1; i <= num; i++){
    if (num % i == 0){
        divisoes++
    } 
}

if (divisoes == 2){
    console.log(`O numero ${num} é primo.`)
} else {
    console.log(`O numero ${num} nao é primo.`)
}

