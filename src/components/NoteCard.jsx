import React from 'react'

const NoteCard = ({heading, onDelete, details}) => {
    return (
        <div className='h-52 w-40 px-3 py-1 relative bg-red-100 border flex flex-col items-start justify-between border-red-500 text-black rounded'>
            <div>
                <h3 className='text-xl font-semibold mb-2'>{heading}</h3>
                <p className='text-sm font-medium text-gray-500'>{details}</p>
            </div>
            <button onClick={onDelete} className='bg-red-500 text-white w-full flex justify-center cursor-pointer active:scale-98 mb-2 rounded'>Remove</button>
        </div>
    )
}

export default NoteCard