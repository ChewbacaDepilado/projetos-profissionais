//object.defineProperty
//object.defineProperties

const proppadrao = (valorinicial) => ({
    value: valorinicial,
    writable: true, 
    configurable: false, 
    enumerable: true 
})

class Usuario {
    nome;
    senha;
    email;

    constructor(email, senha, nome){
        
        Object.defineProperties(this,{
        nome: {
            value: nome,
            writable: true, // se tiver true posso colocar novo nome
            configurable: false, // se tiver true posso deletar o nome
            enumerable: true // se estiver true sera exibido no objeto
    }, senha: {
         value: senha,
            writable: true, 
            configurable: false, 
            enumerable: true 
    }, email: {
         value: email,
            writable: true, 
            configurable: false, 
            enumerable: true 
    }
})}}
const usuario = new Usuario('emails', 'senhas', 'nomes')
usuario.email = 'novoemail'
console.log(usuario)