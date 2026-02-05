import React from 'react'
import Sidebar from './assets/Component/Sidebar'
import Header from './assets/Component/Header'
function App() {
    return (
        <div className='min-h-sreeen '>
            <div className='flex h-screen overflow-hidden'>
             <Sidebar />
             <Header />
            </div>
           
        </div>
    )
}

export default App
