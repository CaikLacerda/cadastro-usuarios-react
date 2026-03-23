import { useState } from 'react'
import './App.css'

function App() {

  return (
    <div className='bg-zinc-800 w-full h-screen'>
      <div>
        <input type="text" name='name' />
        <input type="number" name='age' />
        <input type="email" name='email' />
      </div>
    </div>
  )
}

export default App
