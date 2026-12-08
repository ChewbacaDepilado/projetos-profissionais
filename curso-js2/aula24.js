const soma = (valor) => {
    if(valor > 0) {
        let total = 0
        for(let começo = 1; começo <= valor; começo ++ ){
            total += começo
        }
        return total
         
    }
    
}

//console.log(soma(10))

const soma2 = (valor) => {
    if(valor <= 0 || valor > 100){
        throw new Error('Valor invalido!')
    }
    if( valor > 0){
        return valor + soma(valor -1)
    } 
}


process.stdin.on('data', function(data){
    try {
        console.log(soma2(Number(data)))
    } catch(error){
        console.log(error.message)
        process.stdin.pause()
    }

})