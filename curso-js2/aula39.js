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
         get: () => senha,
         set: (value) => {
            if(value.length < 4) {
                throw new TypeError('A senha deve ter no minimo 4 caracteres')
            }
            senha = value
         }
    }, email: {
         get: () => email,
         set: (value) => email = value
    }
})}}

const usuario = new Usuario ('email', 'senha', 'nome')
usuario.senha = '123'
console.log(usuario.email)