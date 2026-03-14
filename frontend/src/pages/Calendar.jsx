import React, { useEffect, useState } from "react";

function Calendar() {

  const [tasks, setTasks] = useState([]);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = today.toLocaleString("default", { month: "long" });

  const days = [];

  // empty boxes before month start
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // actual days
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }

  // FETCH TASKS FROM DATABASE
  useEffect(() => {
    fetch("http://localhost:5000/tasks")
      .then(res => res.json())
      .then(data => {
        console.log("Tasks from DB:", data);
        setTasks(data);
      })
      .catch(err => console.log(err));
  }, []);

  // GET TASKS FOR SPECIFIC DATE
  const getTasksForDate = (date) => {

    return tasks.filter(task => {

      if (!task.dueDate) return false;

      const taskDate = new Date(task.dueDate);
      const calendarDate = new Date(year, month, date);

      return (
        taskDate.getFullYear() === calendarDate.getFullYear() &&
        taskDate.getMonth() === calendarDate.getMonth() &&
        taskDate.getDate() === calendarDate.getDate()
      );

    });

  };

  return (

    <div className="page">

      <h2>{monthName} {year}</h2>

      <div className="calendarGrid">

        {/* WEEK DAYS */}

        <div className="calendarDay">Sun</div>
        <div className="calendarDay">Mon</div>
        <div className="calendarDay">Tue</div>
        <div className="calendarDay">Wed</div>
        <div className="calendarDay">Thu</div>
        <div className="calendarDay">Fri</div>
        <div className="calendarDay">Sat</div>

        {days.map((date, index) => {

          if (!date) {
            return <div key={index}></div>;
          }

          const isToday = date === today.getDate();
          const dayTasks = getTasksForDate(date);

          return (

            <div
              key={index}
              className={`dateBox ${isToday ? "today" : ""}`}
            >

              <div className="dateNumber">{date}</div>

              {/* SHOW TASK TITLES */}

              {dayTasks.map(task => (

                <div
                  key={task._id}
                  style={{
                    fontSize: "10px",
                    background: "#4f46e5",
                    color: "white",
                    padding: "2px 6px",
                    borderRadius: "6px",
                    marginTop: "4px",
                    maxWidth: "80px",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis"
                  }}
                >
                  {task.title}
                </div>

              ))}

            </div>

          );

        })}

      </div>

    </div>

  );

}

export default Calendar;