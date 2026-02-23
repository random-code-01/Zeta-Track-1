let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const list = document.getElementById("list");

function save(){
 localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render(){
 list.innerHTML="";
 tasks.forEach((t,i)=>{
  let li=document.createElement("li");
  li.textContent=t.text;
  if(t.done) li.classList.add("completed");

  li.onclick=()=>{
    tasks[i].done=!tasks[i].done;
    save(); render();
  };

  let del=document.createElement("button");
  del.textContent="X";
  del.onclick=(e)=>{
    e.stopPropagation();
    tasks.splice(i,1);
    save(); render();
  };

  li.appendChild(del);
  list.appendChild(li);
 });
}

addBtn.onclick=()=>{
 let val=taskInput.value.trim();
 if(!val) return;
 tasks.push({text:val,done:false});
 taskInput.value="";
 save(); render();
};

render();