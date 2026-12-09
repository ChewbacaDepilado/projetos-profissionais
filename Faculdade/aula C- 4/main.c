#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct contato
{
    char nome[50];
    char telefone[20];
    char email[50];
};

int calcularSoma(int num1, int num2){
    return num1 + num2;
}

// int main(){
//     int num1, num2;
//     printf("Digite um numero: ");
//     scanf("%d", &num1);
//     printf("Digite outro numero: ");
//     scanf("%d", &num2);
//     printf("A soma eh %d", calcularSoma(num1, num2));
// }


int main(){

}

void gravarContato(char *caminho){
    FILE *arquivo;
    struct contato c;

    printf("=-=-Gravar Contatos=-=-");

    arquivo = fopen(caminho, "w");
    printf("Digite o nome do contato: ");
    scanf("%s", &c.nome);
}