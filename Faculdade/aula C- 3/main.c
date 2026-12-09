#include <stdio.h>
// int main(){
//     int numeros[10];
//     for (int i = 0; i < 10; i ++){
//         numeros[i] = i + 1;
//         printf("%d\n", numeros[i]);
//     }
// }

// manipulação de string
// int main(){
//     char nome[5];
//     printf("Digite seu nome: ");
//     scanf("%s", &nome);
//     printf("Seu nome eh %s", nome);
// }

//strlen(x) = retorna o tamanho da string
//strcpy(x, y) = copia o conteudo de y para x
//strcat(x, y) = concatena o conteudo de y para x
//strcmp(x, y) = compara o conteudo de x e y
//strlwr(x) = transforma o conteudo de x para minusculo
//strupr(x) = transforma o conteudo de x para maiusculo

//cadastro de nomes
// #include <string.h>
// int main(){
//     char nomeCompleto[80], sobrenome[40];

//     printf("Digite seu nome: ");
//     gets(nomeCompleto);

//     printf("Digite seu sobrenome: ");
//     gets(sobrenome);

//     strcat(nomeCompleto, " ");
//     strcat(nomeCompleto, sobrenome);

//     printf("Seu nome completo eh %s", nomeCompleto);
// }


//manipulando matrizes
int main(){
    int matriz[3] [3];
    int i, j;

    //leitura dos elementos
    for(i = 0;i < 3; i++){
        for (j = 0; j< 3; j ++){
            printf("elemento [%d] [%d]: ", i, j);
            scanf("%d", &matriz[i][j]);
        }
    }
}