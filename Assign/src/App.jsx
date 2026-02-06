import { useMemo,useEffect,useReducer, useState,useRef } from 'react'
import './App.css'
import { useContext } from 'react';
import { TaskContext } from './TaskContext';
import Navbar from './Navbar';
import useSearchTasks from './useSearchTasks';


function App() {
  const { state, dispatch } = useContext(TaskContext);
  const [nowtask, SetNowTask] = useState('')
  const [newvalue, SetNewValue] = useState('')
  const [filter,Setfilter] = useState("ALL")
  const [search,SetSearch] = useState('')
  const [debounceSearch,setDebounceSearch] = useState('')
  const searchedTasks = useSearchTasks(state, search);

  const inputRef = useRef(null)
  console.log(state, "state")


  useEffect(()=>{
      inputRef.current.focus()

    },[])
  useEffect(()=>{
    const timer = setTimeout(()=>{
      setDebounceSearch(search)
    },500)
    return ()=>{
      clearTimeout(timer)
    }
  },[search])

const handleAdd =()=>{
  if(!nowtask.trim()) 
    return
  dispatch({ type: 'ADD', payload: nowtask })
  SetNowTask('')
  inputRef.current.focus()
}

const filteredTask = useMemo(()=>{
  if(filter === 'COMPLETED'){
    let task = state.filter(task => task.comp)
    if (search.trim()){
      task = task.filter(task => task.text.includes())
      return task
    }
    
    return  state.filter(task => task.comp)

  }
  if (filter === 'PENDING') {
    let tasks = state.filter(task => !task.comp);

    if (search.trim()) {
      tasks = tasks.filter(task =>
        task.text.toLowerCase().includes(search.toLowerCase())
      );
    }

    return tasks;
  }

  
  let tasks = state;

  if (debounceSearch.trim()) {
    tasks = tasks.filter(task =>
      task.text.toLowerCase().includes(debounceSearch.toLowerCase())
    );
  }

  return tasks;

}, [state, filter, debounceSearch]);

  return (
    <>
    
      
      <Navbar filter={filter} Setfilter={Setfilter} />    
      <input type='text' onChange={(e)=>{SetSearch(e.target.value)}} placeholder='Search here'/>
      
    
      <input ref={inputRef} type='text' value={nowtask} placeholder='Enter The Task' onChange={(e) => SetNowTask(e.target.value)}/> 
      <button onClick={handleAdd}> Add Task</button>
      <br />
      
      {filteredTask.map((item, index) => {
        return <p key={index}>

        {item.text}
          <button onClick={() => {
            if(newvalue){
              dispatch({ type: "EDIT", payload: { index, newvalue } })
            }
          }}>EDIT
            <input onChange={(e) => SetNewValue(e.target.value)} placeholder='Ener the edited value'></input>
          </button>
          <button onClick={() => dispatch({ type: "DELETE", payload: index })}>DELETE</button>
          <button onClick={() => dispatch({ type: "TOGGLE", payload: index })}> {item.comp ? "undo":"completed"}</button>
          
          
        </p>

      })}
    </>
  )
}

export default App
