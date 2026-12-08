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

const retornaidade = (objeto) => {
    return {
        //nome: objeto.nome,
       // idade: objeto.idade,
        nomeidade : `${objeto.nome} tem ${objeto.idade}`,
    }
}
console.log(lista.map((objeto)=> objeto.idade))
console.log(lista.map(retornaidade))