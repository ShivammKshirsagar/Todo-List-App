import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos")) 
      settodos(todos)
    }
  }, [])
  

  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }



  const handleSave = () => {
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo("")
    saveToLS()
  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item=>{
      return  item.id === id;
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted =! newTodos[index].isCompleted
    settodos(newTodos)
    saveToLS()
  }

  const handleDelete = (e,id)=>{
    let newTodos = todos.filter(item=>{
      return item.id !== id
    })
    settodos(newTodos)
    saveToLS()
  }

  const handleEdit = (e,id)=>{
    let t= todos.filter(i=>i.id === id)
    settodo(t[0].todo)
    let newTodos = todos.filter(item=>{
      return item.id !== id
    })
    settodos(newTodos)
    saveToLS()
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }

  return (
    <>
      <Navbar />

      <div className="container md:m-auto md:h-[90vh] h-screen md:w-1/2 w-[100%] bg-pink-200 rounded-2xl p-4">
        <h1 className="text-xl font-medium">Todo List</h1>
        <div className="flex gap-3 my-5 mb-7">
          <input onChange={handleChange} type="text" value={todo} className="bg-white rounded-xl lg:pr-44 pr-16 px-1" />
          <button onClick={handleSave} disabled={todo.length <= 1} className=" disabled:bg-gray-400 px-2 py-1 bg-pink-600 rounded-full w-fit font-medium text-base transition-all hover:bg-pink-500">Save</button>
        </div>
        <div className="line h-1 bg-gray-400 rounded-full w-3/4 m-auto"></div>
        <div className="todo text-xl font-medium my-2.5">Your Todo's</div>
         <input className='my-4' id='show' onChange={toggleFinished} type="checkbox" checked={showFinished} /> 
         <label className='mx-2' htmlFor="show">Completed Tasks</label> 
        {todos.map(item => { return(( showFinished || !item.isCompleted) && <div key={item.id} className="flex flex-wrap justify-between w-3/4 items-center p-1 m-2">
            <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
          <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
          <div className="buttons flex gap-2">
            <button onClick={(e)=>{handleEdit(e,item.id)}} className="px-2 py-1 bg-pink-600 rounded-full w-fit font-medium text-base transition-all hover:bg-pink-500">Edit</button>
            <button onClick={(e)=>{handleDelete(e,item.id)}} className="px-2 py-1 bg-pink-600 rounded-full w-fit font-medium text-base transition-all hover:bg-pink-500">Delete</button>
          </div>
        </div>
        )
        })}
    </div >
    </>
  )
}

export default App
