import { useState, useEffect } from "react";

function Today() {

const [tasks,setTasks] = useState([]);
const [showModal,setShowModal] = useState(false);

const [title,setTitle] = useState("");
const [desc,setDesc] = useState("");
const [date,setDate] = useState("");

useEffect(() => {
  fetch("http://localhost:5000/tasks")
    .then(res => res.json())
    .then(data => setTasks(data))
    .catch(err => console.log(err));
}, []);


/* ADD TASK */
/* ADD TASK */

const addTask = async () => {

if(title.trim()==="") return;

const newTask = {
title,
description: desc,
dueDate: date,
completed:false
};

try{

const res = await fetch("http://localhost:5000/tasks",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(newTask)
});

const data = await res.json();

setTasks([...tasks,data]);

setTitle("");
setDesc("");
setDate("");
setShowModal(false);

}catch(err){
console.log(err);
}

};

/* TOGGLE */

const toggleDone = async (id) => {

const task = tasks.find(t => t._id === id);

const res = await fetch(`http://localhost:5000/tasks/${id}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
completed: !task.completed
})
});

const updated = await res.json();

setTasks(tasks.map(t =>
t._id === id ? updated : t
));

};

/* DELETE */

const deleteTask = async (id)=>{

await fetch(`http://localhost:5000/tasks/${id}`,{
method:"DELETE"
});

setTasks(tasks.filter(t=>t._id!==id));

};


/* PROGRESS */

const completed = tasks.filter(t=>t.completed).length;

const progress =
tasks.length===0
? 0
: Math.round((completed/tasks.length)*100);



return(

<div className="page">


{/* HEADER */}

<div className="todayHeader">

<h2>Today</h2>

<button
className="addBtnHeader"
onClick={()=>setShowModal(true)}
>
+
</button>

</div>



{/* PROGRESS */}

<div className="progressSection">

<p>{completed} of {tasks.length} tasks completed</p>

<div className="progressBar">

<div
className="progressFill"
style={{width:`${progress}%`}}
></div>

</div>

</div>



{/* TASK LIST */}

<div className="taskList">

{tasks.length===0 ? (

<p className="emptyState">
No tasks today. Click + to add one.
</p>

):( 

tasks.map(task =>(

<div
key={task._id}
className={`taskCard ${task.completed?"done":""}`}
>

<div className="taskLeft">

<input
type="checkbox"
checked={task.completed}
onChange={()=>toggleDone(task._id)}
/>

<div>

<h4>{task.title}</h4>

<p>{task.description}</p>
<span>Due: {task.dueDate || "No date"}</span>

</div>

</div>

<button
className="deleteBtn"
onClick={()=>deleteTask(task._id)}
>
Delete
</button>

</div>

))

)}

</div>



{/* MODAL */}

{showModal && (

<div className="modalOverlay">

<div className="modalBox">

<h3>Add Task</h3>

<input
placeholder="Task title"
value={title}
onChange={e=>setTitle(e.target.value)}
/>

<textarea
placeholder="Description"
value={desc}
onChange={e=>setDesc(e.target.value)}
/>

<input
type="date"
value={date}
onChange={e=>setDate(e.target.value)}
/>

<div className="modalButtons">

<button
className="addBtn"
onClick={addTask}
>
Add Task
</button>

<button
className="cancelBtn"
onClick={()=>setShowModal(false)}
>
Cancel
</button>

</div>

</div>

</div>

)}

</div>

);

}

export default Today;