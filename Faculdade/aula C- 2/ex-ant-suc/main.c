#include <stdio.h>
//programa que calcula antecessor e sucessor
// int main(){
//     int num, ant, suc;
//     printf("Digite um numero: ");
//     scanf("%d", &num);
//     ant = num -1;
//     suc = num + 1;
//     printf("O antecessor de %d eh %d\n", num, ant);
//     printf("O sucessor de %d eh %d\n", num, suc);
//     return 0;
// }

//programa que calcula media entre quatro notas
// int main(){
//     int nota1, nota2, nota3, nota4;
//     float media;
//     printf("Digite a primeira nota: ");
//     scanf("%d", &nota1);

//     printf("Digite a segunda nota: ");
//     scanf("%d", &nota2);

//     printf("Digite a terceira nota: ");
//     scanf("%d", &nota3);

//     printf("digite a quarta nota: ");
//     scanf("%d", &nota4);

//     media = (nota1+nota2+nota3+nota4)/4;

//     printf("A media do aluno eh %.1f", media);

// }


//programa que calcula taxas em depositos

// int main(){
//     float deposito, taxa, rendimento, total;

//     printf("Digite o valor do deposito: ");
//     scanf("%f", &deposito);

//     printf("Informe a taxa de juros: ");
//     scanf("%f", &taxa);

//     rendimento = deposito * (taxa/100);

//     total = deposito + rendimento;

//     printf("O rendimento eh: %.2f\n", rendimento);
//     printf("O total eh: %.2f\n", total);
// }


//programa que pega 2 numeros e faz a potencia do primeiro com o segundo

// #include <math.h>
// int main(){
//     float num1, num2, total;

//     printf("Digite o primeiro numero: ");
//     scanf("%f", &num1);

//     printf("Digite o segundo numero: ");
//     scanf("%f", &num2);

//     total = pow(num1, num2);

//     printf("O numero %.2f elevado a %.2f eh %.2f", num1, num2, total);
// }


//programa que calcula area de trapezio

int main(){
    float base1, base2, altura, area;

    printf("Digite o valor da base 1: ");
    scanf("%f", &base1);

    printf("Digite o valor da base 2: ");
    scanf("%f", &base2);

    printf("Digite o valor da altura: ");
    scanf("%f", &altura);

    area = (base1 + base2) * altura / 2;

    printf("A area do trapezio eh %.2f", area);
}