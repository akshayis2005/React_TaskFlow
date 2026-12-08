
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import AddTask from './pages/AddTask'
import AllTasks from './pages/AllTasks'
import EditTask from './pages/EditTask'

import './App.css'

function App() {

  return (
    <BrowserRouter>

      <div className="main-layout">

        <Sidebar />

        <div className="content">

          <Header />

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route path="/add-task" element={<AddTask />} />
            <Route path="/all-tasks" element={<AllTasks />} />
            <Route path="/edit-task/:id" element={<EditTask />} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>
  )
}

export default App
