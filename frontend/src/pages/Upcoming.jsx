import { useEffect, useState } from "react";

function Upcoming(){

const [tasks,setTasks] = useState([]);

useEffect(()=>{

fetch("http://localhost:5000/tasks")
.then(res=>res.json())
.then(data=>{

const today = new Date();
today.setHours(0,0,0,0);

const upcoming = data
.filter(task => {

if(!task.dueDate) return false;

const due = new Date(task.dueDate);
due.setHours(0,0,0,0);

return due > today;

})
.sort((a,b)=> new Date(a.dueDate) - new Date(b.dueDate));

setTasks(upcoming);

});

},[]);


const daysLeft = (date)=>{

const today = new Date();
const due = new Date(date);

const diff = due - today;

return Math.ceil(diff / (1000 * 60 * 60 * 24));

};


return(

<div className="page">

<h2>Upcoming Tasks</h2>

<div className="taskList">

{tasks.length===0 ? (

<p className="emptyState">No upcoming tasks</p>

):( 

tasks.map(task=>(

<div key={task._id} className="taskCard">

<div>

<h4>{task.title}</h4>

<p>{task.description}</p>

<span>Due: {task.dueDate}</span>

</div>

<div className="daysLeft">
{daysLeft(task.dueDate)} days left
</div>

</div>

))

)}

</div>

</div>

);

}

export default Upcoming;