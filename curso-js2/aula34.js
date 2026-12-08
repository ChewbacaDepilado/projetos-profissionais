const lista = [{
    nome: 'João',
    idade: 20,
    cartoes: ['232', '9373'],
},
{
    nome: 'Jose',
    idade: 16,
    cartoes: ['857', '7454']
},
{
    nome: 'Maria',
    idade: 27,
    cartoes: ['6436', '847']
},
{
    nome: 'Kauane',
    idade: 45,
    cartoes: ['736', '86789']
}
]


const cartao = lista.flatMap((cartao)=> cartao.cartoes)

console.log(cartao)