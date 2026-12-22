let cnt = document.getElementById("cntlabel")
let num = 0
function decrement() {
    cnt.innerText = --num
    if (num < 0) {
        cnt.style.color = "red"
    }
    else if (num == 0) {
        cnt.style.color = "black"
    }


}
function increment() {
    cnt.innerText = ++num
    if (num > 0) {
        cnt.style.color = "green"
    }
    else if (num == 0) {
        cnt.style.color = "black"
    }


}
function reset() {
    cnt.innerText = 0
    num = 0
    cnt.style.color = "black"



}