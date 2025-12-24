import React from 'react'
import NoteCard from './NoteCard'

const NoteList = ({ task, deleteNote }) => {
    return (
        <div className='lg:w-1/2 p-10 lg:border-l-2'>
            <h1 className='text-2xl font-bold text-red-600'>Recent Notes</h1>
            <div id='notesScroll' className={`flex flex-wrap gap-4 mt-5 h-full overflow-y-auto ${task.length === 0 ? "items-center justify-center" : "items-start"}`}>

                {task.length === 0 && (
                    <h1 className='text-gray-600 text-lg flex items-center justify-center'>No Recent Notes...</h1>
                )}

                {task.map(function (elem, idx) {

                    return (
                        <NoteCard key={idx} heading={elem.heading} details={elem.details} onDelete={() => deleteNote(idx)} />
                    )
                }

                )}
            </div>
        </div>
    )
}

export default NoteList