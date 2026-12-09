#include <stdio.h>

// Constante para definir o tamanho máximo do acervo
#define TAMANHO_ACERVO 3

// Struct para armazenar os dados de cada livro
struct Livro {
    int codigo;
    char titulo[50];
    char autor[30];
    char area[30];
    int ano;
    char editora[30];
};

// Assinaturas das funções para modularizar o código
void cadastrarLivros(struct Livro acervo[], int tamanho);
void imprimirLivros(struct Livro acervo[], int tamanho);
void pesquisarLivro(struct Livro acervo[], int tamanho, int codigoBusca);
void ordenarLivros(struct Livro acervo[], int tamanho);

int main() {
    // Declaração do vetor de structs para armazenar o acervo
    struct Livro acervo[TAMANHO_ACERVO];
    // Variável para armazenar a opção escolhida no menu
    int opcao;
    
    // Laço do-while para exibir o menu repetidamente até o usuário escolher sair
    do {
        // Exibição do menu principal
        printf("\n=== Sistema de Gerenciamento de Livros ===\n");
        printf("1 - Cadastrar livros\n");
        printf("2 - Imprimir todos os livros\n");
        printf("3 - Pesquisar livro por código\n");
        printf("4 - Ordenar livros por ano de publicação\n");
        printf("5 - Sair do programa\n");
        printf("Escolha uma opcao: ");
        scanf("%d", &opcao);
        fflush(stdin); // Limpa o buffer do teclado após scanf
        
        // Estrutura switch-case para decidir qual função chamar com base na opção
        switch (opcao) {
            case 1:
                cadastrarLivros(acervo, TAMANHO_ACERVO);
                break;
            case 2:
                imprimirLivros(acervo, TAMANHO_ACERVO);
                break;
            case 3: {
                // Solicita o código para pesquisa dentro do case para escopo local
                int codigoBusca;
                printf("Digite o codigo do livro a pesquisar: ");
                scanf("%d", &codigoBusca);
                fflush(stdin); // Limpa buffer
                pesquisarLivro(acervo, TAMANHO_ACERVO, codigoBusca);
                break;
            }
            case 4:
                ordenarLivros(acervo, TAMANHO_ACERVO);
                printf("Livros ordenados por ano de publicaçao!\n");
                break;
            case 5:
                printf("Saindo do programa...\n");
                break;
            default:
                printf("Opçao invalida! Tente novamente.\n");
        }
    } while (opcao != 5); // Condição para continuar o laço enquanto não for sair
    
    return 0;
}

// Função para cadastrar livros: percorre o vetor e solicita dados via scanf
void cadastrarLivros(struct Livro acervo[], int tamanho) {
    // Laço for para iterar sobre cada posição do vetor
    for (int i = 0; i < tamanho; i++) {
        printf("\nCadastrando livro %d:\n", i + 1);
        printf("Codigo: ");
        scanf("%d", &acervo[i].codigo);
        fflush(stdin);
    
        printf("Título: ");
        scanf("%s", acervo[i].titulo);
        fflush(stdin); 

        printf("Autor: ");
        scanf("%s", acervo[i].autor);
        fflush(stdin);

        printf("Área: ");
        scanf("%s", acervo[i].area);
        fflush(stdin);

        printf("Ano: ");
        scanf("%d", &acervo[i].ano);
        fflush(stdin); 

        printf("Editora: ");
        scanf("%s", acervo[i].editora);
        fflush(stdin);
    }
    printf("Cadastro concluído!\n");
}

// Função para imprimir todos os livros: percorre o vetor e exibe os dados
void imprimirLivros(struct Livro acervo[], int tamanho) {
    printf("\n=== Lista de Livros ===\n");
    // Laço for para iterar sobre o vetor
    for (int i = 0; i < tamanho; i++) {
        // Verifica se o código é válido (assumindo que código 0 significa não cadastrado, para evitar imprimir lixo)
        if (acervo[i].codigo != 0) {
            printf("Livro %d:\n", i + 1);
            printf("Código: %d\n", acervo[i].codigo);
            printf("Título: %s\n", acervo[i].titulo);
            printf("Autor: %s\n", acervo[i].autor);
            printf("Área: %s\n", acervo[i].area);
            printf("Ano: %d\n", acervo[i].ano);
            printf("Editora: %s\n", acervo[i].editora);
            printf("--------------------\n");
        }
    }
}

// Função para pesquisar livro por código: solicita código e percorre o vetor com laço while
void pesquisarLivro(struct Livro acervo[], int tamanho, int codigoBusca) {
    int encontrado = 0; // Flag para indicar se o livro foi encontrado
    int i = 0; // Índice para o laço while
    // Laço while para percorrer o vetor (como especificado na etapa)
    while (i < tamanho && !encontrado) {
        if (acervo[i].codigo == codigoBusca) {
            printf("Livro encontrado:\n");
            printf("Código: %d\n", acervo[i].codigo);
            printf("Título: %s\n", acervo[i].titulo);
            printf("Autor: %s\n", acervo[i].autor);
            printf("Área: %s\n", acervo[i].area);
            printf("Ano: %d\n", acervo[i].ano);
            printf("Editora: %s\n", acervo[i].editora);
            encontrado = 1; // Define flag como verdadeiro
        }
        i++; // Incrementa índice
    }
    if (!encontrado) {
        printf("Livro com código %d não encontrado.\n", codigoBusca);
    }
}

// Função para ordenar livros por ano: implementa BubbleSort
void ordenarLivros(struct Livro acervo[], int tamanho) {
    // Laços for aninhados para o algoritmo de bolha
    for (int i = 0; i < tamanho - 1; i++) {
        for (int j = 0; j < tamanho - i - 1; j++) {
            // Compara os anos e troca se necessário
            if (acervo[j].ano > acervo[j + 1].ano) {
                // Variável temporária para troca
                struct Livro temp = acervo[j];
                acervo[j] = acervo[j + 1];
                acervo[j + 1] = temp;
            }
        }
    }
}


