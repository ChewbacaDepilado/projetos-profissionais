class Pessoa{
    nome;
    idade;
    filhos;

    quantosfilhos() {
        if (this.filhos) {
            return this.filhos.length
        } return 0
    }

    constructor(nome, idade, filhos){
        this.nome = nome
        this.idade = idade
        this.filhos = filhos
    }
}
const filho1 = new Pessoa('Gustavo', 20)
const filho2 = new Pessoa('Joao', 10)
const pessoa = new Pessoa('Jose', 45, [filho1, filho2])
console.log(`O(A) ${pessoa.nome} tem ${pessoa.quantosfilhos()} filhos`)
//console.log(pessoa.nome)