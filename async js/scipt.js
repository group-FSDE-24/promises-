

// console.log(1)
// let i = 0
// const timer = setInterval(() => {
//     console.log('HELLO')
//     i++
//     if(i === 5){
//         clearInterval(timer)
//     }
// }, 2000);
// setTimeout(() => {
//     console.log(3)
// }, 0);
// console.log(2)

// const myAsync = (ms) => {
//     return new Promise((resolve, reject) => {
//         if (ms > 1000) {
//             resolve('okay')
//         } else {
//             reject('WRONG')
//         }

//     })
// }

// myAsync(900)
// .then((res) => {
//     res++
//     console.log(res)
//     return res
// })
// .then((res) => {
//     res++
//     console.log(res)
//     return res
// })
// .then((res) => {
//     res++
//     console.log(res)
//     return res
// })
// .catch((err) => {
//     console.log(err)
// })
// .finally(() => {
//     console.log('finally')
// })
// // console.log('STRICT CODE')

// console.log('STRICT CODE as')
// function asyncF(callback) {
//     callback()
// }

// asyncF(() => console.log('callback'))

// async function myA() {
//     try {
//         let res = await myAsync(200)
//         console.log(res)
//     } catch (err) {
//         console.log(err, 'err')
//     } finally {
//         console.log('finally')
//     }
// }

// myA()
// Promise.all([1,myAsync(200),3]).then((res) => console.log(res))
// Promise.any([myAsync(200),myAsync(200)]).then((res) => console.log(res))
// Promise.race([Promise.resolve('okay1'),Promise.reject('okay2'),3]).then((res) => console.log(res))

// Promise.allSettled([1,myAsync(200),3]).then((res) => console.log(res))

console.log('1')
Promise.resolve('2').then((res) => console.log('Promise'))
queueMicrotask(() => console.log('queueMicrotask'))
setTimeout(() => console.log('setTimeout'),0)
setInterval(() => console.log('setInterval'),0)
console.log('3')

