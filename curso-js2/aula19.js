function calcular(){
    console.log('calcular 1')
    console.log(arguments)
}

const calcular2 = function (){
    console.log('calcular 2')
    return 34567
}

const calcular3 = (funçao) => {
    console.log('calcular 3')
    return funçao()
}

console.log('resultado', calcular3(calcular2))