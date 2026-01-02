import React from 'react'
import Link from 'next/link'
import { FiChevronDown, FiUserPlus } from 'react-icons/fi'
const Header = () => {
  return (
    <div className='flex item-center justify-betweenm-2.5 h-10 absolute w-full top-0 left-0 pl-2 pr-12'>
      <button className='flex item-center gap-1 bg-[#2f2f2f2] hover:bg-black font-semibold tracking-wide px-3 py-2 rounded-lg duration-300'>ChatGpt
        <FiChevronDown/>
      </button>
      <Link href={"/signin"} >SignIn</Link>
      </div>
  )
}

export default Header