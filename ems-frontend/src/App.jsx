import React from 'react'
import './App.css'
import EmployeeComponent from './components/EmployeeComponent'
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import { BrowserRouter,Routes, Route } from 'react-router-dom'

export default function App() {
  return (
  <>
    <BrowserRouter>
    <HeaderComponent></HeaderComponent>
    <Routes>
      {/* localhost:3000 */}
      <Route path='/' element={<ListEmployeeComponent></ListEmployeeComponent>}></Route>
      {/* localhost:3000/employees */}
      <Route path='/employees' element={<ListEmployeeComponent></ListEmployeeComponent>}></Route>
      {/* localhost:3000/add-employee */}
      <Route path='/add-employee' element={<EmployeeComponent></EmployeeComponent>}></Route>
      {/* localhost:3000/edit_update-employee/employee_id */}
      <Route path='/edit-employee/:id' element={<EmployeeComponent></EmployeeComponent>}></Route>

    </Routes>
    <FooterComponent></FooterComponent>
   </BrowserRouter>
  </>
  )

}
