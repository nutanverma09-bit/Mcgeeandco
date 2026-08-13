import React from 'react'
import { Link } from 'react-router'

export default function Breadcrumbs({title1,title2}) {
  return (
    <div className='flex lg:p-3 py-2 lg:mx-[50px] mx-[20px] border-gray-300 text-[#656159] lg:text-sm text-[11px]'>
        <Link className='hover:text-[#3a2804]' to={'/'}>Home&nbsp;&nbsp;</Link>
        <p>/&nbsp;&nbsp;</p>
        <p className='hover:text-[#3a2804] cursor-pointer'> {title1}</p>
        <p className=''> {title2}</p>
    </div>
  )
}