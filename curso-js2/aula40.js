const objeto = {
    abc: '123',
    def: '456',
    ghi: '789'


}

const novobjeto ={
    ...objeto,
    final: 'final'
}

const lista = [45, 2672, 847, 48, 9378]
const lista2 = [937, 9746, 36, 9437]

const listajunta = [
    ...lista, ...lista2
]

console.log(listajunta)

//console.log(objeto)
//console.log(novobjeto)