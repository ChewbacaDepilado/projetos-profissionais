process.stdin.setEncoding('utf8')

let maiorstring = ''
let resultado = []

function contar(valor){
    let retorno = ''
    const removeenter = valor.trim()
    const split = removeenter.split(' ')

    for(let i = 0; i < split.length; i++){
        if (i === 0){
            retorno = split[i].length
        } else {
            retorno = `${retorno}-${split[i].length}`
        }
        if (split[i].length >= maiorstring.length){
            maiorstring = split[i].length
        }
       }
        return retorno
}

process.stdin.on('data', function(data){
    //console.log(contar(data))
    //console.log('voce digitou: '+ data)
    //console.log('digite novamente: ')
    if (data == 0){
        for( let i = 0; i <= resultado.length; i++) {
    console.log(resultado[i])
    console.log('maior string é', maiorstring)
}
        process.stdin.pause()
    }
    resultado.push(contar(data))
})


