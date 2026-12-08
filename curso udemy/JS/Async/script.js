// // set timeout
// console.log('ainda não executou')

// setTimeout(function(){
//     console.log('requisição assincrona')
// }, 2000)

// console.log('ainda não executou 2')

// // setInterval
// console.log('ainda não começou')

// // setInterval(function(){
// //     console.log('intervalo assincrono')
// // }, 3000)

// // console.log('ainda não começou')
// // =-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-

// // promises
// const promessa = Promise.resolve(5+5)

// console.log('algum codigo')

// promessa.then(value => {
//     console.log(`A soma é ${value}`)
//     return value
// })
// .then((value) => value - 1)
// .then((value)=> console.log(`Agora é ${value}`))

// console.log('outro codigo')

// // falha na promise
// Promise.resolve(4 * 'asd')
// .then((n) => {
//     if(Number.isNaN(n)){
//         throw new Error('valores inválidos')
//     }
// })
// .catch((erro) => console.log(`Um erro ocorreu: ${erro}`))

// rejeitando promise
// function checkNumber(n){
//     return new Promise((resolve, reject) =>{
//         if(n > 10){
//             resolve(`O numero é maior que 10`)
//         } else {
//             reject(new Error('Número muito baixo'))
//         }
//     })
// }
// const a = checkNumber(20)
// const b = checkNumber(10)

// a.then((v) => console.log(`O resultado é ${v}`)).catch((erro) => console.log(`Um erro ocorreu: ${erro}`))

// b.then((v) => console.log(`O resultado é ${v}`)).catch((erro) => console.log(`Um erro ocorreu: ${erro}`))

// resolvendo varias promisses
const p1 = new Promise((resolve, reject) => {
    setTimeout(function(){
        resolve(10)
    }, 1000)
})
const p2 = Promise.resolve(10 + 10);

const p3 = new Promise((resolve, reject) =>{
    if (30 > 10){
        resolve(30)
    }else{
        reject('erro!')
    }
})

Promise.all([p1, p2, p3]).then((values) => console.log(values))

// async functions
async function somarDelay(a, b) {
    return a + b
}

somarDelay(2, 4).then((value)=>{
    console.log(`o valor da soma é: ${value}`)
})

// async await
function resolveDelay(){
    return new Promise((resolve) => {
        setTimeout(()=>{
            resolve('resolveu a promise')
        }, 2000)
    })
}

async function chamadaAsync(){
    console.log('Chamando a Promise e esperando o resultado')
    const result = await resolveDelay()
    console.log(`O resultado chegou: ${result}`)
}

chamadaAsync()

// generators
function* generator(){
    yield 1
    yield 2
}

const gen = generator()

console.log(gen.next().value)
console.log(gen.next().value)