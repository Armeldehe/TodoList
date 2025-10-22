import React from 'react'
import { Todo } from './Todo.jsx'

/**
* @author
* @function TodoList
**/

export const TodoList = (props) => {
    const handleDelete = (task) => {
        props.deleteTask(task);
    }
  return(
    <div>
        {
            props.todos.map((task, index) => {
                return <Todo key={index} task={task} onDelete={handleDelete} />
            })
        }
    </div>
   )
  }
