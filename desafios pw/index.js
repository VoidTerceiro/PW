const btn = document.getElementById("submit_btn")
const h1 = document.querySelector("h1")
const input = document.querySelector("input")

btn.addEventListener("click",((e)=>{
    h1.textContent = input.value
    
}))