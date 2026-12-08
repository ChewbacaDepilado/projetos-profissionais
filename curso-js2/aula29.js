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

//const novapessoa= lista.find((pessoa)=> pessoa.nome == 'Kauane')
const buscarpessoa = (pessoa) => pessoa.nome == 'Kauane'
const novapessoa = lista.find(buscarpessoa) 
console.log(novapessoa)