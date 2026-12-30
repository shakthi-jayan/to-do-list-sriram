import React, { useState } from 'react'

const App = () =>{
    const [todo, setTodo] = useState('');
    const[todoList, setTodoList] = useState([]);

const addtodo = () =>{
    if(todo.trim() === '') return;
    setTodoList([...todoList, {id:Date.now(), text:todo, completed: false}])
    setTodo('');
}

const togglecomplete = (id) =>{
    setTodoList(
        todoList.map((item) =>
            item.id === id? {...item, completed: !item.completed}: item
        )
    )
}

const deleteTodo = (id) =>{
    setTodoList(
        todoList.map((item) => item.id !== id)
    )
    }

  return (
    <div className='app-container'>
<h1>To-Do List</h1>
<div className="input-container">
    <input 
    type="text"
    placeholder='add a new task...'
    value={todo}
    onChange={(e) => setTodo(e.target.value)}
    />
    <button className='add-btn' onClick={addtodo}>Add</button>
</div>
<ul className='todo-list'>
{todoList.map((item) => (
    <li 
    key={item.id} 
    onClick={() => togglecomplete(item.id)}
    style={{
        cursor : 'pointer',
        TextDecoration: item.completed? 'line-through': 'none',
        color: item.completed? 'gray':'black'
    }}

    ><span>{item.text}</span> 
    <button
        className='delete-btn'
        onClick={(e) =>{
            e.stopPropagation();
            deleteTodo(item.id);
        }}
        >delete</button>
    </li>
))}
</ul>
    </div>
  )
}

export default App