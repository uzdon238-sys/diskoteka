// setTimeout => qanchadir vaqt kutib keyin ish bajaradi
// setInterval => xar vaqt oraligida ish bajarildi

// 1sekund => 1000 ms

// setTimeout(()=> {
//     console.log("Vaqt tugadi!");
// }, 2000)

// let i = 0
// const interval = setInterval(() => {
//     if(i<9){
//         console.log("Yana bajarildi");
//         i++
//     } else{
//         clearInterval(interval)
//     }
// }, 1000)

const body = document.querySelector('body')
const count = document.querySelector('h1')


function RandomNumber(min, max){
    return Math.floor(Math.random() * max - min + 1) + min
}

window.addEventListener("click", () => {
    let R = RandomNumber(0, 255)
    let G = RandomNumber(0, 255)
    let B = RandomNumber(0, 255)

    body.style.background = `rgb(${R}, ${G}, ${B})`
})