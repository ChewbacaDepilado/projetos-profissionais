function calcular() {
    var num = document.getElementById('numero')
    var tab = document.getElementById('seltab')
    if (num.value.length == 0) {
        alert('Por favor digite um numero!!')
    } else {
        var numero = Number(num.value)
        let c = 1
        tab.innerHTML = ''
        while (c <= 10) {
            let item = document.createElement('option')
            item.text = `${numero} x ${c} = ${numero*c}`
            item.value = `tab${c}`
            tab.appendChild(item)
            c++
        }
    }
    
    }


    
    
