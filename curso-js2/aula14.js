const mensagem = 'meu nome é yuri '
const mensagem2 = 'tenho 24 anos'
console.log(mensagem.length)

//junta duas strings
console.log(mensagem.concat(mensagem2))

//pega so uma parte da string
console.log(mensagem.substring(5))

//separa a string em arrays
console.log(mensagem.split(' '))

//ecmascript
console.log(`oi ${mensagem}${mensagem2}`)

//maiusculo
console.log(mensagem.toUpperCase())

//replace
console.log(mensagem2.replace('24', '20'))