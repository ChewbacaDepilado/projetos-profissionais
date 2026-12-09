#include<stdio.h>
#include<string.h>
#define NIVEL_MINIMO_CAIXA 10
#define NIVEL_MAXIMO_CAIXA 980
    
// int main(void)
// {
//     float nivelMinimoCaixa, nivelMaximoCaixa, nivelMedicao;
//     printf("Informe o nível da medicao: ");
//     scanf("%f", &nivelMedicao);
//     char mensagem[30];
    
//     if (NIVEL_MINIMO_CAIXA >= nivelMedicao){
//         mensagem = "Ligar Bomba";
//     }else if (nivelMedicao >= NIVEL_MAXIMO_CAIXA){
//         mensagem = "Desligar Bomba";
//     }else{
//         mensagem = "Manter Bomba ligada";
//     }    
//     printf("%s", mensagem);
//}


#include <stdio.h>
 
int main()
{
     int y = 15;
     int z = 15;
 
     while (y >= 0){
         y--;
         printf("While \n");
     }
 
     do{
        printf("Do While \n");
        z--;
      }while(z > 0);
}
