const title = document.getElementById("title")

const btn = document.getElementById("btn")
const myName = document.getElementById("my_name")

const plus = document.getElementById("plus")
const count = document.getElementById("count")
const minus = document.getElementById("minus")
const reset = document.getElementById("reset")

title.innerHTML = "Learn DOM Manipulation in Javascript"

btn.addEventListener("click", function (){
    myName.innerHTML = "Mr. Abcd"
    // btn.innerHTML = "Name Shown"
})

let total = 0
plus.addEventListener("click", function(){
    count.innerHTML = ++total
})

minus.addEventListener("click", function(){
    if(total > 0){
        count.innerHTML = --total
    }
})

reset.addEventListener("click", function(){
    count.innerHTML = 0
})
