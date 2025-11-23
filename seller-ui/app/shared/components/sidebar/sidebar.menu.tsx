import React from 'react'

interface props {
    title:string;
    children:React.ReactNode
}
const SidebarMenu = ({title,children}:props) => {
  return (
    <div className='block'>
        <h3 className='text-sm tracking-[0.04rem] pl-1 text-[#ccc]'>{title}</h3>
        {children}
    </div>
  )
}

export default SidebarMenu