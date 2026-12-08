const Yuri = {
    nome: 'Yuri',
    idade: 25,
    peso: 75,
    genero: 'masculino',
    nacionalidade: 'brasileiro',
}

const exibirinformaçoes = (pessoa, informaçao) =>{
    console.log(`${informaçao} do(a) ${pessoa.nome}:`, pessoa[informaçao])
    ///console.log(`idade do(a) ${pessoa.nome}:`, pessoa.idade)
    ///console.log(`Nacionalidade do(a) ${pessoa.nome}:`, pessoa.nacionalidade)
    ///console.log(`Gênero do(a) ${pessoa.nome}:`, pessoa.genero)
}

exibirinformaçoes(Yuri, 'peso')