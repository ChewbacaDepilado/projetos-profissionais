#include <stdio.h>
 int main(void){
     int numero;

     printf("Digite um numero:");
     scanf("%d", &numero);

     if (numero % 5 == 0){
         printf("O numero %d eh divisivel por 5", numero);
     } else {
         printf("O numero %d nao eh divisivel por 5", numero);
   }
 }

// int main(){
//     //nomeação de variaveis
//     int idade, ano;
//     float altura;
//     char nome[30];
    
//     //entrada e saida de dados
//     printf("Digite o seu nome: ");
//     scanf("%s", nome);

//     printf("Digite sua idade: ");
//     scanf("%d", &idade);

//     printf("Digite sua altura: ");
//     scanf("%f", &altura);

//     ano = 2025 - idade;

//     printf("Seu nome eh %s\n", nome);
//     printf("Sua idade eh %d\n", idade);
//     printf("Sua altura eh %.2f\n", altura);
//     printf("O seu ano de nascimento eh %d\n", ano);

//     return 0;

// }