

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

// console.log('1')
// Promise.resolve('2').then((res) => console.log('Promise'))
// queueMicrotask(() => console.log('queueMicrotask'))
// setTimeout(() => console.log('setTimeout'),0)
// setInterval(() => console.log('setInterval'),0)
// console.log('3')

const clientsObj =
    { name: "Alice", phone: "+7 579 872 69 53", card: "8363 8453 9654 0263" }

const clientsArr = [
    { name: "Alice", phone: "+7 579 872 69 53", card: "8363 8453 9654 0263" },
    { name: "Tom", phone: "+7 839 784 02 73", card: "" },
    { name: "", phone: "+7 932 875 64 74", card: "9651 8632 9632 0763" },
    { name: "Kate", phone: "", card: "0765 4567 9234 9222" },
    { name: "", phone: "+7 974 973 17 83", card: "0742 7541 8765 6622" },
    { name: "Nik", phone: "+7 792 074 812 03", card: "0711 2239 9763 6263" },
    { name: "Sam", phone: "", card: "0711 2279 6389 6376" },
    { name: "Max", phone: "+7 456 433 34 67", card: "" },
    { name: "Bill", phone: "+7 753 832 32 42", card: "" },
    { name: "Helen", phone: "", card: "9653 7820 9765 7543" },
];



// function fetchClients() {
//     return new Promise((res, rej) => {
//         let types = typeof clientsArr === undefined || typeof clientsArr === null
//         if (Array.isArray(clientsArr) && !types) {
//             res(clientsArr[Math.floor(Math.random() * clientsArr.length)])

//         } else {
//             rej('DATA IS NOT FIT')
//         }
//     })
// }

// let clientsList = document.querySelector("#clientsList")
// setInterval(() => {
//     fetchClients().then((res) => {
//         if (!res.name || !res.phone || !res.card) {
//             clientsList.style.display = 'none'
//             document.querySelector("#loading").style.display = 'block'
//             document.querySelector("#loading").innerText = "LOADING..."


//         } else {
//             document.querySelector("#loading").style.display = 'none'
//             clientsList.style.display = 'block'
//             clientsList.querySelector("#name").innerText = res.name
//             clientsList.querySelector("#phone").innerText = res.phone
//             clientsList.querySelector("#card").innerText = res.card
//         }
//     }).catch((err) => {
//         clientsList.style.display = 'none'
//         document.querySelector("#loading").style.display = 'block'
//         document.querySelector("#loading").innerText = err
//     })
// }, 2000)

/// DUYME ILE TAPSHIRIQ

let objOrArr

document.querySelector('#wrongData').addEventListener('click', () => {
    objOrArr = { ...clientsObj }
    fetchTimeout()
})

document.querySelector('#fitData').addEventListener('click', () => {
    objOrArr = [...clientsArr]
    fetchTimeout()
})

let clientsList = document.querySelector("#clientsList")
function fetchTimeout() {
    // setTimeout(() => {
    fetchClients().then((res) => {
        if (!res.name || !res.phone || !res.card) {
            clientsList.style.display = 'none'
            document.querySelector("#loading").style.display = 'block'
            document.querySelector("#loading").innerText = "LOADING..."
        } else {
            document.querySelector("#loading").style.display = 'none'
            clientsList.style.display = 'block'
            clientsList.querySelector("#name").innerText = res.name
            clientsList.querySelector("#phone").innerText = res.phone
            clientsList.querySelector("#card").innerText = res.card
        }
    }).catch((err) => {
        clientsList.style.display = 'none'
        document.querySelector("#loading").style.display = 'block'
        document.querySelector("#loading").innerText = err
    })
    // }, 500)
}


function fetchClients() {
    return new Promise((res, rej) => {
        setTimeout(() => {
            let types = typeof objOrArr === undefined || typeof objOrArr === null
            if (Array.isArray(objOrArr) && !types) {
                res(objOrArr[Math.floor(Math.random() * objOrArr.length)])
            } else {
                rej('DATA IS NOT FIT')
            }
        }, 500)
    })
}

