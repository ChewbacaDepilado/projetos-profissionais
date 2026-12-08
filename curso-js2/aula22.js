const sleep = async(ms) => {
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve('resolveu')
        },2000)
    })
}


const aguardar = async() => {


console.log('passou 1')
await sleep()
console.log('passou 2')
console.log('passou 3')
}

aguardar()