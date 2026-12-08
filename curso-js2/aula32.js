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

lista.sort((a, b) => {
    if (a.nome.toUpperCase() < b.nome.toUpperCase()) {
        return -1
    }
    if (a.nome.toUpperCase() > b.nome.toUpperCase()) {
        return 1
    }
    return 0
})

console.log(lista)