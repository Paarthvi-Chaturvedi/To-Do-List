const inputEl = document.getElementById("input-el")
const buttonEl = document.getElementById("button-el")
const ulEl = document.getElementById("ul-el")

buttonEl.addEventListener("click", function(){
    ulEl.innerHTML += `<li><input type="checkbox"> ${inputEl.value}</li>`

})