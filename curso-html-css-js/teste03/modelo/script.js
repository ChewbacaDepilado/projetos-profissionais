let nome = document.getElementById('nome')
let lista = []
let list = document.getElementById('lista')
let res = document.getElementById('res')

function inlista(n, l) {
    if(l.indexOf(nome.value) != -1) {
        return true
    } else {
        return false
    }
}
function acrescentar() {
    if (!inlista(nome.value, lista)) {
        lista.push(nome.value)
        let item = document.createElement('option')
        item.text = `${nome.value} foi adicionado`
        list.appendChild(item)
        res.innerHTML = ''
    } else {alert('[Erro] nome invalido, ou ja esta na lista!!')}
    nome.value = ''
    nome.focus()
}
function finalizar() {
  
}