// // var, let e const
// var x = 10
// var y = 15

// if(y > 10){
//     var x = 5
//     console.log(x)
// }
// console.log(x) 

// let a = 10
// let b = 15

// if(b > 10){
//     let a = 5
//     // console.log(a)
// }
// // console.log(a)

// function logName(){
//     const name = 'Yuri'
//     console.log(name)
// }
// const name = 'Kauane'

// // logName()
// // console.log(name)

// // arrow function
// const sum = function(a, b){
//     return a + b
// }

// const arrowSum = (a, b)=> a + b

// // console.log(sum(5,5))
// // console.log(arrowSum(5,5))

// const greeting = (name)=>{
//     if(name){
//         return `Hello ${name}`
//     } else {
//        return 'Hello'
//     }
// }

// // console.log(greeting('Yuri'))
// // console.log(greeting())

// const user ={
//     name: 'Yuri',
//     sayUsername(){
//         setTimeout(function(){
//             console.log(this)
//             console.log(`Username: ${this.name}`)
//         }, 1000)
//     },
//     sayUsernameArrow(){
//     setTimeout(()=>{
//         console.log(this)
//         console.log(`Username: ${this.name}`)
//     }, 2000)
// }
// }

// // user.sayUsername()
// // user.sayUsernameArrow()

// // filter
// const arr = [1, 2, 3, 4, 5, 6]

// const highNumbers = arr.filter((n)=>{
//     if(n >= 3){
//         return n
//     }
// })
// console.log(highNumbers)

// const users = [
//     {name: 'Yuri', available: true},
//     {name:'Kauane', available: false},
//     {name:'Nicolas', available: true},
//     {name: 'gilvan', available: false},
//     {name: 'moreno', available: true}
// ]

// const availableUser = users.filter((user) => user.available)
// console.log(availableUser)

// // map
// const products = [
//     {name: 'Camisa', price: 10.99, category: 'Roupas'},
//     {name: 'Chaleira Elétrica', price: 150, category: 'Eletro'},
//     {name: 'Fogão', price: 499, category: 'Eletro'},
//     {name: 'Calça Jeans', price: 37.99, category: 'Roupas'}
// ]

// products.map((product)=>{
//     if(product.category === 'Roupas'){
//         product.onsale = true
//     }
// })

// console.log(products)

// template literals
const username = 'yuri'
const age = 25

console.log(`O nome do usuário é ${username} e ele tem ${age} anos`)

// destructuring
const fruits = ['Maçã', 'Mamão', 'Laranja']

const [f1, f2, f3] = fruits

console.log(f1, f3)

const productDetails = {
    name: 'Mouse',
    price: 40.00,
    category: 'Periférico',
    color: 'Cinza'
}

const {name: productName, price, category, color} = productDetails
console.log(productName, price)

// spread operator

const a1 = [1, 2, 3]
const a2 = [4, 5, 6]
const a3 = [...a1, ...a2]
console.log(a3)
const a4 = [0, ...a3, 7]
console.log(a4)

const carName = {name: 'Gol'}
const carBrand = {brand: "volkswagen"}
const otherInfos = {km: 1000000, price: 49999}

const car = {...carName, ...carBrand, ...otherInfos}
console.log(car)

// classes
class Product {
    constructor(name, price){
        this.name = name
        this.price = price
    }

    productDiscount(discount){
        return this.price *((100 - discount) / 100)
    }
}

const shirt = new Product('Camisa gola V', 20)
console.log(shirt)

console.log(shirt.productDiscount(10))

// herança
class ProductWithAttributes extends Product{
    constructor(name, price, colors){
        super(name, price)
        this.colors = colors
    }
    showColors(){
    console.log('as cores são: ')
    this.colors.forEach((color)=>{
        console.log(color)
    })
}
}

const hat = new ProductWithAttributes('Chapéu', 29.99, ['Preto', 'Amarelo'])
hat.showColors()
