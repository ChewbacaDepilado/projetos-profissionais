const lista = [{
    nome: 'João',
    idade: 20,
},
{
    nome: 'Jose',
    idade: 16,
},
{
    nome: 'Maria',
    idade: 27,
},
{
    nome: 'Kauane',
    idade: 45,
}
]


const resultadoSome = lista.some((objeto) => objeto.idade > 50)

const resultadoEvery = lista.every((objeto) => objeto.idade > 10)

console.log(resultadoSome)
console.log(resultadoEvery)