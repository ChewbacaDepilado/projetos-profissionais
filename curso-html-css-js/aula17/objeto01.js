let amigo = {nome: 'josé',
sexo: 'M',
peso: 75,
engordar(p=0){
    console.log('engordou')
    this.peso += p
}}
amigo.engordar(5)
console.log(`${amigo.nome} pesa ${amigo.peso}kg`)