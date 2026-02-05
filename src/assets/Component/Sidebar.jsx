import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHome, faUsers, faBook, faGraduationCap, faCog, faChalkboardUser, faClipboardList, faFileAlt, faChalkboard } from '@fortawesome/free-solid-svg-icons'

const Sidebar = () => {
  return (
    <div className='fixed left-0 top-20 w-64 h-screen bg-[#e6dede] text-[#8f8a8a] flex flex-col p-4 gap-4 border-2 border-gray-200 hover:bg-red-800 hover:text-blue-500 cursor-pointer transition-colors duration-300'>
      <div className='flex mt-4 items-center gap-3 p-2 '>
        <FontAwesomeIcon icon={faHome} size="lg" />
        <span>Dashboard</span>
      </div>
      <div className='flex items-center gap-3 p-2 '>
        <FontAwesomeIcon icon={faUsers} size="lg" />
        <span>Students</span>
      </div>
      <div className='flex items-center gap-3 p-2 rounded-md'>
        <FontAwesomeIcon icon={faChalkboardUser} size="lg" />
        <span>Classes/courses</span>
      </div>
      <div className='flex items-center gap-3 p-2 '>
        <FontAwesomeIcon icon={faClipboardList} size="lg" />
        <span>Attendence</span>
      </div>
      <div className='flex items-center gap-3 p-2 '>
        <FontAwesomeIcon icon={faFileAlt} size="lg" />
        <span>Exams</span>
      </div>
      <div className='flex items-center gap-3 p-2 '>
        <FontAwesomeIcon icon={faCog} size="lg" />
        <span>Settings</span>
      </div>

    </div>
  )
}

export default Sidebar