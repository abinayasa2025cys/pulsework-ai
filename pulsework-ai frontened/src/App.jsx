import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import TaskForm from './pages/TaskForm'
import Dashboard from './pages/Dashboard'
import Employees from './components/Employees'
import MyTasks from './pages/MyTasks'
import Settings from './pages/Settings'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Task Routes */}
        <Route path="/create-task" element={<TaskForm />} />
        <Route path="/my-tasks" element={<MyTasks />} />

        {/* Employee Route */}
        <Route path="/employees" element={<Employees />} />
        <Route path="/settings" element={<Settings />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App;