#include <stdio.h>

// Constante para tamanho do acervo
#define TAMANHO_ACERVO 20

// Struct para Livro
struct Livro {
    int codigo;
    char titulo[50];
    char autor[30];
    char area[30];
    int ano;
    char editora[30];
};

int main() {
    struct Livro acervo[TAMANHO_ACERVO]; // Vetor de structs
    
    // Cadastro: laço for para ler dados de 20 livros
    printf("Cadastro de livros:\n");
    for (int i = 0; i < TAMANHO_ACERVO; i++) {
        printf("Livro %d:\n", i + 1);
        printf("Código: ");
        scanf("%d", &acervo[i].codigo);
        printf("Título: ");
        scanf("%s", acervo[i].titulo);
        printf("Autor: ");
        scanf("%s", acervo[i].autor);
        printf("Área: ");
        scanf("%s", acervo[i].area);
        printf("Ano: ");
        scanf("%d", &acervo[i].ano);
        printf("Editora: ");
        scanf("%s", acervo[i].editora);
    }
    
    // Impressão: laço for para exibir todos
    printf("\nLivros cadastrados:\n");
    for (int i = 0; i < TAMANHO_ACERVO; i++) {
        printf("Código: %d, Título: %s, Autor: %s, Área: %s, Ano: %d, Editora: %s\n",
               acervo[i].codigo, acervo[i].titulo, acervo[i].autor, acervo[i].area, acervo[i].ano, acervo[i].editora);
    }
    
    // Pesquisa: solicita código e busca com laço for e if
    int codigoBusca;
    printf("\nDigite código para pesquisar: ");
    scanf("%d", &codigoBusca);
    int encontrado = 0;
    for (int i = 0; i < TAMANHO_ACERVO; i++) {
        if (acervo[i].codigo == codigoBusca) {
            printf("Encontrado: Código: %d, Título: %s, Autor: %s, Área: %s, Ano: %d, Editora: %s\n",
                   acervo[i].codigo, acervo[i].titulo, acervo[i].autor, acervo[i].area, acervo[i].ano, acervo[i].editora);
            encontrado = 1;
            break;
        }
    }
    if (!encontrado) {
        printf("Não encontrado.\n");
    }
    
    // Ordenação: BubbleSort com laços for aninhados e troca
    for (int i = 0; i < TAMANHO_ACERVO - 1; i++) {
        for (int j = 0; j < TAMANHO_ACERVO - i - 1; j++) {
            if (acervo[j].ano > acervo[j + 1].ano) {
                struct Livro temp = acervo[j];
                acervo[j] = acervo[j + 1];
                acervo[j + 1] = temp;
            }
        }
    }
    
    // Impressão após ordenação
    printf("\nLivros ordenados por ano:\n");
    for (int i = 0; i < TAMANHO_ACERVO; i++) {
        printf("Código: %d, Título: %s, Autor: %s, Área: %s, Ano: %d, Editora: %s\n",
               acervo[i].codigo, acervo[i].titulo, acervo[i].autor, acervo[i].area, acervo[i].ano, acervo[i].editora);
    }
    
    return 0;
}
