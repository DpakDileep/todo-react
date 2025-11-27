import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import TodoType from './TodoType'
import TodoList from './TodoList'

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<TodoType />}/>
        <Route path='/list' element={<TodoList />}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
