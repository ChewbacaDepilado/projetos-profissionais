const lista = [{
    nome: 'João',
    idade: 20,
    exibir: true,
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
const filter = (pessoa) => pessoa.idade > 20
const listafilt = lista.filter(filter)
const exibir = lista.filter((pessoa)=> !!pessoa.exibir)
//console.log(lista)
console.log(listafilt)
//console.log(exibir)