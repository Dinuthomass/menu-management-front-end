

import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Dashboard from './Pages/Dashboard'
import ItemsPage from './Pages/ItemsPage'
import Home from './Pages/Home'


function App() {


  return (
    <>
   <Routes>
    <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
       <Route path="/items/:menuId" element={<ItemsPage />} />
      <Route path="/*" element={<Navigate to="/" />} />
   </Routes>

    </>
  )
}

export default App