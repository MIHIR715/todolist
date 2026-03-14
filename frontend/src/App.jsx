import { useState, useEffect } from "react";
import "./styles.css";

/* IMPORT PAGES */

import Today from "./pages/Today";
import Upcoming from "./pages/Upcoming";
import Calendar from "./pages/Calendar";
import StickyWall from "./pages/StickyWall";


function App() {

const [tasks,setTasks] = useState(()=>{
const saved = localStorage.getItem("tasks")
return saved ? JSON.parse(saved) : []
})

const [selectedId,setSelectedId] = useState(null)

const [newTask,setNewTask] = useState("")
const [search,setSearch] = useState("")

const [title,setTitle] = useState("")
const [description,setDescription] = useState("")
const [dueDate,setDueDate] = useState("")

/* PAGE NAVIGATION */

const [activePage,setActivePage] = useState("today")

/* SAVE TASKS */

useEffect(()=>{
localStorage.setItem("tasks",JSON.stringify(tasks))
},[tasks])

/* GET SELECTED TASK */

const selectedTask = tasks.find(t => t.id === selectedId)

/* LOAD SELECTED DATA */

useEffect(()=>{

if(selectedTask){
setTitle(selectedTask.title || "")
setDescription(selectedTask.description || "")
setDueDate(selectedTask.dueDate || "")
}

},[selectedId])

/* TOGGLE TASK */

const toggleTask=(id)=>{

setTasks(tasks.map(task =>
task.id === id
? {...task,done:!task.done}
: task
))

}

/* ADD TASK */

const addTask=(e)=>{

if(e.key==="Enter" && newTask.trim()!==""){

const task={
id:Date.now(),
title:newTask,
done:false,
description:"",
dueDate:""
}

setTasks([...tasks,task])
setSelectedId(task.id)
setNewTask("")

}

}

/* DELETE TASK */

const deleteTask=()=>{

if(!selectedId) return

setTasks(tasks.filter(t=>t.id!==selectedId))
setSelectedId(null)

}

/* SAVE CHANGES */

const saveTask=()=>{

if(!selectedId) return

setTasks(tasks.map(task=>{

if(task.id===selectedId){

return{
...task,
title,
description,
dueDate
}

}

return task

}))

}

/* SEARCH */

const filteredTasks = tasks.filter(task =>
task.title.toLowerCase().includes(search.toLowerCase())
)

return(

<div className="app">

{/* SIDEBAR */}

<div className="sidebar">

<h2 className="logo">TaskFlow</h2>

<input
className="search"
placeholder="Search tasks..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<div className="section">

<p className="sectionTitle">TASKS</p>

<p
className={`menuItem ${activePage==="today"?"active":""}`}
onClick={()=>setActivePage("today")}
>
Today
</p>

<p
className={`menuItem ${activePage==="upcoming"?"active":""}`}
onClick={()=>setActivePage("upcoming")}
>
Upcoming
</p>

<p
className={`menuItem ${activePage==="calendar"?"active":""}`}
onClick={()=>setActivePage("calendar")}
>
Calendar
</p>

<p
className={`menuItem ${activePage==="sticky"?"active":""}`}
onClick={()=>setActivePage("sticky")}
>
Sticky Wall
</p>


</div>



</div>

{/* PAGE CONTENT */}

{activePage==="today" && (

<Today
tasks={tasks}
filteredTasks={filteredTasks}
selectedId={selectedId}
setSelectedId={setSelectedId}
toggleTask={toggleTask}
newTask={newTask}
setNewTask={setNewTask}
addTask={addTask}
/>

)}

{activePage==="upcoming" && (

<Upcoming
tasks={tasks}
selectedId={selectedId}
setSelectedId={setSelectedId}
toggleTask={toggleTask}
/>

)}

{activePage==="calendar" && (

<Calendar
tasks={tasks}
setSelectedId={setSelectedId}
/>

)}

{activePage==="sticky" && (

<StickyWall/>

)}

{/* DETAILS PANEL */}

<div className="details">

{selectedTask ? (

<>

<h3>Task Details</h3>

<div className="detailBlock">

<label>Title</label>

<input
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

</div>

<div className="detailBlock">

<label>Description</label>

<textarea
placeholder="Add description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
/>

</div>

<div className="detailBlock">

<label>Due date</label>

<input
type="date"
value={dueDate}
onChange={(e)=>setDueDate(e.target.value)}
/>

</div>

<button
className="saveBtn"
onClick={saveTask}
>

Save Changes

</button>

<button
className="deleteBtn"
onClick={deleteTask}
>

Delete Task

</button>

</>

) : (

<div style={{opacity:0.6}}>

<h3>No Task Selected</h3>
<p>Select or create a task to see details</p>

</div>

)}

</div>

</div>

)

}

export default App