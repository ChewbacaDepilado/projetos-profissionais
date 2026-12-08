class Usuario {
    email;
    senha;
    nome;
    validarsenha(email, senha){
        return email  == this.email && senha == this.senha
    }
    constructor(email, senha, nome){
        this.email = email
        this.senha = senha
        this.nome = nome
    }
}

class Administrador extends Usuario{
    permissoes;

    validarsenha(email, senha){
        return email  == this.email && senha == this.senha
    }

    constructor(email, senha, nome, permissoes){
        super(email, senha, nome)
        this.permissoes = permissoes
    }
}

class Comprador extends Usuario{
    compras;
}

const admin = new Administrador('email@email.com','1235','julio',[1, 6])

const comprador = new Comprador()

comprador.senha = 'nova senha'

const usuario = new Usuario('email.com', 'senha','nome')

console.log(usuario.validarsenha('email.com','senha'))

console.log(admin.validarsenha('email@email.com','1235'))