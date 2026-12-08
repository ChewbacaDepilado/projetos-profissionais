
function intermediario (x, y) {
    let maior = 0
    let menor = 0
    if(x < y){
        maior = y
        menor = x
    } else {
        maior = x
        menor = y
    }
    while(menor <= maior){
        menor ++
        soma()
    } 
}

function soma (...numeros){
    let total = 0
    for( let num of numeros) {
        total += num
    } return console.log(total)
}


function exercicio (x, y) {
    intermediario (menor, maior)
}

function multiplo2 (x, y){
    let maior = 0
    let menor = 0
    let soma = 0
    if(x < y) {
        menor = x
        maior = y
    } else {
        maior = x
        menor = y
    }
    for(menor; menor <= maior; menor ++){
        if (menor % 13 !== 0) {
            soma += menor
        }
    }
    return soma
}

