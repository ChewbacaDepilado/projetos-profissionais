//Suponha que você está desenvolvendo um sistema de gestão de estoque para uma empresa de vendas de produtos eletrônicos.
//Crie uma classe Produto que tenha as seguintes propriedades: nome, preco, descricao, codigo, quantidade_em_estoque.
//A classe deve ter métodos para alterar o preço do produto, adicionar mais unidades do produto no estoque e remover unidades do produto do estoque. Esses métodos devem garantir que o preço seja um número positivo e que a quantidade de unidades em estoque nunca seja negativa.
//Em seguida, crie uma classe Smartphone que herde de Produto e adicione as seguintes propriedades: marca, modelo e sistema_operacional. A classe deve ter um método que retorne uma descrição completa do smartphone, incluindo todas as suas propriedades.
//Por fim, crie um objeto smartphone1 da classe Smartphone, altere seu preço, adicione mais unidades no estoque e exiba sua descrição completa.
//Obs.: Não precisa criar utilizando o Object.defineProperties, mas lembre de criar funções com essas regras dentro da classe.


class Produto {
    nome;
    preço;
    descriçao;
    codigo;
    quantidade;

    alterarpreço(novopreço) {
        if (novopreço >= 0) {
        this.preço = novopreço
        } else {
            throw new Error('preço invalido')
            
        }}

    adicionarquantidade(valor) {
        this.quantidade += valor
    }

    removerquantidade(valor){
        if (this.quantidade - valor >= 0) {
        this.quantidade -= valor
        }
    }

    constructor(nome, descriçao, codigo){
        this.nome = nome
        this.descriçao = descriçao
        this.codigo = codigo
        this.preço = 0
        this.quantidade = 0
    }
}

class Smartphone extends Produto{
    marca;
    modelo;
    sistemaoperacional;

    descriçao() {
        return `
        Nome: ${this.nome}\n
        Preço: ${this.preço}\n
        Codigo: ${this.codigo}\n
        Quantidade em estoque: ${this.quantidade}\n
        Marca: ${this.marca}\n
        Modelo: ${this.modelo}\n
        Sistema operacional${this.sistemaoperacional}`
    }
    constructor(nome, descriçao, codigo, marca, modelo, sistemaoperacional){
        super(nome, descriçao, codigo)
        this.marca = marca
        this.modelo = modelo
        this.sistemaoperacional = sistemaoperacional
    }
}

const smartphone1 = new Smartphone(
    'Samsung Galaxy',
    '64gb, 3gb RAM',
    '9494073',
    'Samsung',
    'Galaxy M62',
    'Android 12'
)

smartphone1.alterarpreço(500)
smartphone1.adicionarquantidade(10)
smartphone1.removerquantidade(2)
smartphone1.alterarpreço(-500)
console.log(smartphone1)