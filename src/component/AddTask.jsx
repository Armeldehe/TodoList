import React from 'react'

/**
* @author
* @function AddTask
**/

export const AddTask = (props) => {
  return(
    <div>

        <input type="text" id="taskInput" placeholder="Enter a task" />
        <button onClick={(e) => {
            e.preventDefault();
            const taskInput = document.getElementById('taskInput');
            const newTask = taskInput.value;
            if (newTask) {
                props.onAddTask(newTask);
                taskInput.value = '';
            }
        }}>Add Task</button>
    </div>
   )
  }
