#include <stdio.h>
#include <math.h>
#include <string.h>
int main(void){
    int numero1;
    int numero2;
    int resultado;
    char op[10];
    int codigoOP;

    printf("Digite um numero: ");
    scanf("%d", &numero1);

    printf("Digite outro numero: ");
    scanf("%d", &numero2);

    printf("Digite a operacao que deseja fazer:  ");
    scanf("%s", &op);

    if (strcmp(op, "soma") == 0){
        codigoOP = 1;
    } else if (strcmp(op, "subtracao")== 0){
        codigoOP = 2;
    } else if (strcmp(op, "multiplicacao") == 0){
        codigoOP = 3;
    } else if (strcmp(op , "divisao")== 0) {
        codigoOP = 4;
    }
    
    
    
    switch(codigoOP) {
        case 1:
        resultado = numero1 + numero2;
        printf("O resultado da soma eh: %d", resultado);
        break;

        case 2:
        resultado = numero1 - numero2;
        printf("O resultado da subtracao eh: %d", resultado);
        break;

        case 3:
        resultado = numero1 * numero2;
        printf("O resultado da multiplicacao eh: %d", resultado);
        break;

        case 4:
        resultado = numero1 / numero2;
        printf("O resultado da divisao eh: %d", resultado);
        break;
    }
}