
let num = document.getElementById('num')
let lista = []
let list = document.querySelector('select#lista')
let res = document.getElementById('res')

function isNumero(n) {
    if(Number(n) >= 1 && Number(n) <= 100) {
        return true
    } else {
        return false
    }
}

function inlista(n, l) {
    if (l.indexOf(Number(n)) != -1) {
        return true
    } else {
        return false
    }
}

function acrescentar() {
   if (isNumero(num.value) && !inlista(num.value, lista)) {
        lista.push(Number(num.value))
        let item = document.createElement('option')
        item.text = `valor ${num.value} adicionado.`
        list.appendChild(item)
        res.innerHTML= ''
        
   } else {
        alert('Valor invalido ou ja encontrado na lista!!')
   }
   num.value = ''
   num.focus()
}

function finalizar() {
    lista.sort()
    let soma = 0
    let i = 0
    let maior = lista[0]
    let menor = lista[0]
    for (let pos in lista) {
        if (lista[pos] > maior)
            maior = lista[pos]
        if (lista[pos] < menor)
            menor = lista[pos]
    }
    for (let pos in lista){
        soma += lista[pos]
    }
    if (lista.length >= 1){
    res.innerHTML += `Temos o total de ${lista.length} numeros cadastrados <br>
    <br>O maior valor informado foi ${maior}<br>
    <br>O menor valor informado foi ${menor}<br>
    <br>Somando todos os valores temos ${soma}<br>
    <br>A media dos valores adicionados é ${soma/lista.length
    }`

    
} else {
    alert('[erro!!] Nenhum numero adicionado!')
}
} 