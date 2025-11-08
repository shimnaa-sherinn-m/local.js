const input = document.getElementById("input")
const loginbt = document.getElementById("loginbt")
const logoutbt = document.getElementById("logoutbt")
const txt = document.getElementById("txt")

const token = localStorage.getItem("token")
console.log(token);

if (token) {
    txt.innerHTML = "user already logined"
}

function loginfn() {
    const val = input.value
console.log(val);

localStorage.setItem("token",val)

txt.innerHTML = "USER LOGINED"

}


function logoutfn() {
    localStorage.removeItem("token")
    window.location.reload()
}