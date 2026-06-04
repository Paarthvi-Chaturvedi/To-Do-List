let todoList = []

const inputEl = document.getElementById("input-el")
const ulEl = document.getElementById("ul-el")
const buttonEl =document.getElementById("button-el")
const tasksDone = JSON.parse(localStorage.getItem("todoList"))
const deleteEl = document.getElementById("delete-el")



buttonEl.addEventListener("click", function(){
    todoList.push(inputEl.value.trim())
    inputEl.value = ""
    localStorage.setItem("todoList", JSON.stringify(todoList))
    renderList()

})

if(tasksDone){
    todoList = tasksDone
    renderList(todoList)
}


function renderList(){
    ulEl.innerHTML =  ""
    for(let i =0; i < todoList.length; i++){
        const li = document.createElement("li")
        li.innerHTML = `<input type="checkbox">${todoList[i]}</i>`

        const inputCheck = li.querySelector("input")
        inputCheck.addEventListener("change", function(){
            if(inputCheck.checked){
                li.style.textDecoration = "line-through"
                li.style.opacity = "0.5"
            }else{
                li.style.textDecoration = "none"
                li.style.opacity = "1"
            }
        })
        ulEl.appendChild(li)
        
    }
}
deleteEl.addEventListener("click", function(){
    localStorage.clear()
    ulEl.innerHTML = ""
})
