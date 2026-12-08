let num = [1,4,3,6,9]
num.sort()
/*num.sort()
for (let pos = 0;pos < num.length;pos++) {
    console.log(num[pos])
}*/
for (let pos in num) {
    console.log(num[pos])
}
let loc = num.indexOf(6)
console.log(`o numero 6 se encontra na posiçao ${loc}`)