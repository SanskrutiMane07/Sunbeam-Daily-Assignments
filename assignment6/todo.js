const input = document.getElementById("todoinput")
const taskbtn = document.getElementById("taskbtn")
const total = document.getElementById("total")
const complete = document.getElementById("complete")
const todolist = document.getElementById("todolist")
function addTask() {
    const ip = input.value.trim()
    if (!ip)
        return
    const li = document.createElement("li")
    li.className = "listitem";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const label = document.createElement("label");
    label.textContent = ip;

     const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "delete-btn";
      delBtn.setAttribute("aria-label", "Delete task");
      delBtn.textContent = "🗑️";

      checkbox.addEventListener("change",()=>{
        updateCnt()
      })
      delBtn.addEventListener("click",()=>{
        li.remove()
        updateCnt()
})

    li.append(checkbox, label, delBtn);
    todolist.appendChild(li);
    input.value= ""
    updateCnt();
}
function updateCnt(){
    let checkbox = todolist.querySelectorAll('input[type="checkbox"]')
    let all = checkbox.length
    let completed=0
    checkbox.forEach((ch)=>{
        if(ch.checked){
            completed++
        }
    });

    total.innerText = "Total Tasks:"+all;
    complete.innerText ="Completed:"+completed;


}