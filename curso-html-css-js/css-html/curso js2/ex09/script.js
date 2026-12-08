let n1 = document.querySelector(".n1")

let n2 = document.querySelector(".n2")

let resp = document.querySelector(".resp")

function calcular() { 
    let v1 = Number(n1.value)
    let v2 = Number(n2.value)
    let elevado = Math.pow(v1, v2)
    resp.innerHTML = `${v1} elevado a ${v2} = ${elevado}.`
    
}