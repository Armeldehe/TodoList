import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AddTask } from './component/AddTask.jsx'
import { TodoList } from './component/TodoList.jsx'
import React from 'react'

class App extends React.Component {
  state = {
    Todos: []
  }
  updateTodo = (newTodo) => {
    this.setState({ Todos: [...this.state.Todos, newTodo] })
  }
  deleteTodo = (task) => {
    const filteredTodos = this.state.Todos.filter((t) => t !== task);
    this.setState({ Todos: filteredTodos });
  }

  render() {
    return (
      <>
      <h3>Todo List</h3>
      <AddTask onAddTask={this.updateTodo} />
      <TodoList todos={this.state.Todos} deleteTask={this.deleteTodo} />


      </>

  )
}
}

export default App
