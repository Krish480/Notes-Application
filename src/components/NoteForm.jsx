import React from 'react'

const NoteForm = ({heading, details, setDetails, setHeading, submitHandler}) => {
  return (
    <form className='flex items-start lg:w-1/2 flex-col gap-4 p-10'
        onSubmit={submitHandler}>
        <h1 className='text-2xl font-bold text-red-500'>Add Notes</h1>

        <input
          type="text"
          placeholder='Enter Notes Heading...'
          className='px-5 py-2 w-full border-2 border-red-500 outline-none focus:shadow-md focus:shadow-red-500 rounded'
          required
          value={heading}
          onChange={function (e) {
            setHeading(e.target.value)
          }}
        />

        <textarea className='px-5 py-2 h-32 w-full border-2 border-red-500 focus:shadow-md focus:shadow-red-500 outline-none rounded'
          placeholder='Write Details...'
          value={details}
          required
          onChange={function (e) {
            setDetails(e.target.value)
          }}
        >
        </textarea>

        <button className='bg-red-600 outline-none active:scale-98 font-bold text-white w-full px-5 py-2 rounded'>Add Note</button>

      </form>
  )
}

export default NoteForm