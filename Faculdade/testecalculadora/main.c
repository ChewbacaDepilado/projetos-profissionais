#include <stdio.h>
#include <string.h>

int main()
{
    int num;
    int num2;
    char op[20];

    printf("Digite um numero: ");
    scanf("%d", &num);

    printf("Digite outro numero: ");
    scanf("%d", &num2);

    printf("Digite a operacao que deseja fazer: ");
    scanf("%s", op);

    if (strcmp(op, "soma") == 0)
    {
        printf("%d + %d = %d", num, num2, num + num2);
    }
    else if (strcmp(op, "subtracao") == 0)
    {
        printf("%d - %d = %d", num, num2, num - num2);
    }
    else if (strcmp(op, "multiplicacao") == 0)
    {
        printf("%d * %d = %d", num, num2, num * num2);
    }
    else if (strcmp(op, "divisao") == 0)
    {
        printf("%d / %d = %d", num, num2, num / num2);
    }
}