#include <stdio.h>
//int main() {
  //int idade;

  //printf("Digite sua idade: ");

 // scanf("%d", &idade);

   // if (idade >= 18) {
    //    printf("A pessoa eh maior de idade.");
   // } else {
    //    printf("A pessoa eh menor de idade.");
    //   }
  // }


//#include <stdio.h>
//#include <math.h>

//int main(){
   // int numero;
    //float raiz;
   // printf("digite um numero inteiro: ");
   // scanf("%d", &numero);

   // if (numero % 2 == 0) {
    //    raiz = sqrt(numero);
     //   printf("A raiz quadrada de %d eh %.2f", numero, raiz);
   // }
   // return 0;
//}


// int main(void){
//   int numero;
//   printf("digite um numero de 1 a 4: ");
//   scanf("%d", &numero);
  
//   switch (numero) {
//     case 1:
//     printf("Voce digitou o numero 1\n");
//     break;

//     case 2:
//     printf("Voce digitou o numero 2\n");
//     break;

//     case 3:
//     printf("Voce digitou o numero 3\n");
//     break;

//     case 4:
//     printf("Voce digitou o numero 4\n");
//     break;

//     default:
//     printf("Voce digitou um numero invalido\n");
//     break;
//   }
  

// int main(void){
//   for (int i = 1; i <= 10; i++){
//     if(i % 2 == 0){
//       printf("O numero %d eh par\n", i);
//     } else{
//       printf("O numero %d eh impar\n", i);
//     }
//   }

// }

int main(){
  int contador = 0;
  while (contador <= 5){
    printf("Numero %d \n", contador);
    contador++;
  }
  printf("programa encerrado\n");


  do
  {
    printf("Numero %d \n", contador);
    contador++;
  } while (contador <= 5);
  printf("programa encerrado");
  
}

