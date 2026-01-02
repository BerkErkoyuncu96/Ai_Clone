import React from 'react'
import { TbPaperclip } from 'react-icons/tb'
const chatinput = () => {
  return (
    <div className='w-full flex flex-col items-center justify-center mx-auto pt-3 px-4'>
      <form className='bg-white/10 rounded-full flex items-center px-4 py-2.5 w-full'>
        <TbPaperclip/>
        <input type="text"
          placeholder='Message ChatGpt'
          className='bg-transparent text-white outline-none pleaceholder:text-gray-400 px-3 w-full'/>
      </form>
    </div>
  )
}

export default chatinput  