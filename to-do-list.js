const input=document.getElementById("input");
const addBtn=document.getElementById("addBtn");
const listOfTasks=document.getElementById("listOfTasks");

addBtn.addEventListener("click",addTask);

function addTask(){
    const addedTask=task.value;
    if(addedTask=== ""){
        return;
    }
    const li=document.createElement("li");
    li.className="taskItems";
    const checkbox=document.createElement("input");
    checkbox.type="checkbox";
    checkbox.addEventListener("change",()=>{
        li.classList.toggle("completed",checkbox.checked);

    });
    const span=document.createElement("span");
    span.textContent=addedTask;

    const deleteBtn=document.createElement("button");
    deleteBtn.type="button";
    deleteBtn.textContent="❌";
    deleteBtn.addEventListener("click",()=>li.remove());

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    listOfTasks.appendChild(li);
    task.value="";


}


