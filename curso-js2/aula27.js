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
let soma = 0
for(let i = 0; i < lista.length; i++){
    soma+=lista[i].idade
}

//lista.forEach((objeto) => console.log(objeto))

//lista.forEach((objeto) => {
 //   soma+= objeto.idade
//})


//const somaidade = (obj) =>{
  //  soma+= obj.idade
//}
//lista.forEach(somaidade)
console.log(`soma: `,soma)