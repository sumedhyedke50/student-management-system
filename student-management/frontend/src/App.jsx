
import Attendence from './pages/Attendence'
import Courses from './pages/Courses'
import Dashboard from './pages/Dashboard'

import { BrowserRouter, Route, Routes } from 'react-router'
import Students from './pages/Students'
import { ToastContainer } from 'react-toastify'
import AddStudent from './pages/AddStudnet'
import AddCourse from './pages/AddCourse'
function App() {

  return (
    <>

      <BrowserRouter>

        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/students" element={<Students />} />

          <Route path="/courses" element={<Courses />} />

          <Route path="/attendence" element={<Attendence />} />

          <Route path="/addstudent" element={<AddStudent />} />

          <Route path='/addcourse' element={<AddCourse />} />

          <Route path="/logout" element={<h2>Logout Page</h2>} />
        </Routes>

      </BrowserRouter>

      <ToastContainer></ToastContainer>
    </>
  )
}

export default App
