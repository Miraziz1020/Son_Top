let randomson = Math.floor(Math.random() * 10 + 1)
let p = document.getElementById("p")
let meningson = document.getElementById("meningson")
let urinish = document.getElementById("urinish")
let urinishlar = 0

function tekshirish() {
    let a = +meningson.value
    if (randomson === a) {
        p.innerText = `Javob to'g'ri men ${randomson} sonini o'ylagan edim`
    } else {
        p.innerText = `Javob noto'g'ri`
    } 
    
    urinishlar++
    urinish.innerHTML = `Urinishlar: ${urinishlar}`
}


// Man ChatGPT-dan qildim

function restart() {
    location.reload();
}

