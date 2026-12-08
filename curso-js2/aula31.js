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

const pessoa ={
    Yuri: {
        idade: 24
    },
    Kauane: {
        idade: 21
    } 
}

const pessoas = lista.reduce((acc, objeto) => {
    return {
        ...acc,
        [objeto.nome]: {
            idade : objeto.idade
        }
    }

}
, {}) 

const funçaoreduce = (acc, objeto) => {
    return {
        ...acc,
        [objeto.nome] :{
            idade : objeto.idade
        }
    }
}

const pessoas2 = lista.reduce(funçaoreduce,{
    julio: {
        idade: 60
    }
})

const pessoasarray = lista.reduce((acc, objeto) => {
    acc.push(objeto.idade)
    return acc
}, [])


const chaves = Object.keys(pessoas)

const listadevolta = chaves.map((chave) => ({
    nome: chave,
    idade: pessoas[chave].idade
    }))
//console.log(chaves)

//console.log(Object.keys(lista[0]))

console.log(listadevolta)