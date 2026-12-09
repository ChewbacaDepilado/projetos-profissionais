#include <stdio.h>
#include <string.h>

//constante para tamanho do acervo
#define TAMANHO_ACERVO   20


//struct dos livros com os campos necessarios
struct livro
{
    int codigo;
    char titulo[50];
    char autor[30];
    char area[30];
    int ano;
    char editora[30];
};

void cadastrarLivros(struct livro acervo[], int tamanho);
void imprimirLivros(struct livro acervo[], int tamanho);
void pesquisarLivro(struct livro acervo[], int tamanho, int codigoBusca);
void ordenarLivros(struct livro acervo[], int tamanho);


int main(){
    //vetor de structs
    struct livro acervo[TAMANHO_ACERVO];

    //declaração de variavel para perguntar a opção
    int opcao;

    do {
        printf("Sistema de gerenciamento de livros.\n");
        printf("1 - Cadastrar livros\n");
        printf("2 - Imprimir todos os livros\n");
        printf("3 - Pesquisar livro por codigo\n");
        printf("4 - Ordenar livros por ano de publicacao\n");
        printf("5 - Sair do programa\n");
        scanf("%d", &opcao);
        fflush(stdin);//limpa o buffer do teclado

        //switchcase para definir oque sera feito
        switch (opcao){
            case 1:
                cadastrarLivros(acervo, TAMANHO_ACERVO);
                break;

            case 2:
                imprimirLivros(acervo, TAMANHO_ACERVO);
                break;

            case 3:{
            //pergunta o codigo de pesquisa
                int codigoBusca;
                printf("Digite o codigo de busca: ");
                scanf("%d", &codigoBusca);  
                fflush(stdin);
                pesquisarLivro(acervo, TAMANHO_ACERVO, codigoBusca);
                break;
            }

            case 4:
                printf("Ordenando livros...\n");
                ordenarLivros(acervo, TAMANHO_ACERVO);
                break;

            case 5:
                printf("Saindo do programa.\n");
                break;

            default:
                printf("Opcao invalida. Tente novamente.\n");
                break;
        }


    } while (opcao != 5);
}

    //funçao pra cadastrar livros
    void cadastrarLivros(struct livro acervo[], int tamanho){
        for (int i = 0; i < tamanho; i++){
            printf("Cadastrando livro %d:\n", i + 1);
            printf("Codigo: ");
            scanf("%d", &acervo[i].codigo);

            printf("Titulo: ");
            scanf(" %49[^\n]", acervo[i].titulo);

            printf("Autor: ");
            scanf(" %49[^\n]", acervo[i].autor);

            printf("Area: ");
            scanf(" %49[^\n]", acervo[i].area);

            printf("Ano: ");
            scanf("%d", &acervo[i].ano);
            
            printf("Editora: ");
            scanf(" %49[^\n]", acervo[i].editora);
        }
    }

    //função para imprimir livros cadastrados
    void imprimirLivros(struct livro acervo[], int tamanho){
        printf("=== Lista de Livros ===\n");
        
        for (int i = 0; i < tamanho; i++){
            if(acervo[i].codigo == 0) continue;
            printf("Livro %d:\n", i + 1);
            printf("Codigo: %d\n", acervo[i].codigo);
            printf("Titulo: %s\n", acervo[i].titulo);
            printf("Autor: %s\n", acervo[i].autor);
            printf("Area: %s\n", acervo[i].area);
            printf("Ano: %d\n", acervo[i].ano);
            printf("Editora: %s\n", acervo[i].editora);
            printf("--------------------\n");
        }}
    

    //função para pesquisar livro pelo codigo
    void pesquisarLivro(struct livro acervo[], int tamanho, int codigoBusca){
        int achar = 0;
        for (int i = 0; i < tamanho; i++){
            if (acervo[i].codigo == codigoBusca){
                printf("Livro encontrado:\n");
                printf("Codigo: %d\n", acervo[i].codigo);
                printf("Titulo: %s\n", acervo[i].titulo);
                printf("Autor: %s\n", acervo[i].autor);
                printf("Area: %s\n", acervo[i].area);
                printf("Ano: %d\n", acervo[i].ano);
                printf("Editora: %s\n", acervo[i].editora);
                achar = 1;
            }
        } if (achar == 0){
            printf("Livro nao encontrado.\n");}
        }
    

    //função para ordenar usando bubblesort
   void ordenarLivros(struct livro acervo[], int tamanho) {
    
    for (int i = 0; i < tamanho - 1; i++) {
        for (int j = 0; j < tamanho - i - 1; j++) {
            if (acervo[j].ano > acervo[j + 1].ano) {
                struct livro temp = acervo[j];
                acervo[j] = acervo[j + 1];
                acervo[j + 1] = temp;
            }
        }
    }
}


