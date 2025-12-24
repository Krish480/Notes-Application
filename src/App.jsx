import React, { useState } from 'react'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'

const App = () => {

  const [heading, setHeading] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]

    console.log(task);

    copyTask.push({ heading, details })
    setTask(copyTask)

    setHeading('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }

  return (
    <div className='h-screen text-white lg:flex '>
      <NoteForm heading={heading} setHeading={setHeading} details={details} setDetails={setDetails} submitHandler={submitHandler} />
      <NoteList task={task} deleteNote={deleteNote} />
    </div>
  )
}

export default App