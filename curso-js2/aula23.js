const fatorial = (valor) => {
    if (valor == 0 || valor ==1){
        return 1
    }
    return valor * fatorial(valor - 1)
}


//console.log(fatorial(4))


function fatorial2(valor){
    for(let i = valor - 1; i > 0 ; i --){
        valor *= i
    }
    return valor
}

console.log(fatorial2(4))