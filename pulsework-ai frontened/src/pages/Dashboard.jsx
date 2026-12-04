import React, { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

function Dashboard() {

  const navigate = useNavigate()

  const [tasks, setTasks] = useState([])
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')

  // Logout Function
  const handleLogout = async () => {
    try {
      await API.post('/auth/logout')

      localStorage.removeItem('user')

      alert('Logged out successfully!')

      navigate('/login')

    } catch (error) {
      console.error('Logout error:', error)
      alert('Unable to logout. Please try again.')
    }
  }

  // Fetch dashboard data from backend
  const fetchDashboardData = useCallback(async (showLoader = false) => {
    try {
      if (showLoader) {
        setRefreshing(true)
      }

      const [taskResponse, employeeResponse] = await Promise.all([
        API.get('/tasks'),
        API.get('/employees')
      ])

      const taskData = Array.isArray(taskResponse.data)
        ? taskResponse.data
        : taskResponse.data.tasks || []

      const employeeData = Array.isArray(employeeResponse.data)
        ? employeeResponse.data
        : employeeResponse.data.employees || []

      setTasks(taskData)
      setEmployees(employeeData)
      setError('')

    } catch (err) {
      console.error('Dashboard error:', err)
      setError('Unable to load dashboard data. Please check your backend.')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  // Initial fetch and automatic refresh every 10 seconds
  useEffect(() => {
    fetchDashboardData()

    const interval = setInterval(() => {
      fetchDashboardData()
    }, 10000)

    return () => clearInterval(interval)
  }, [fetchDashboardData])

  // Calculate task statistics
  const totalTasks = tasks.length

  const completedTasks = tasks.filter(
    task => task.status?.toLowerCase() === 'completed'
  ).length

  const inProgressTasks = tasks.filter(
    task => task.status?.toLowerCase() === 'in progress'
  ).length

  const pendingTasks = tasks.filter(
    task => task.status?.toLowerCase() === 'pending'
  ).length

  const completionPercentage = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0

  // Get latest five tasks
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5)

  // Format dates
  const formatDate = (date) => {
    if (!date) return 'Not specified'

    const parsedDate = new Date(date)

    if (isNaN(parsedDate.getTime())) return 'Not specified'

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  // Get employee name
  const getEmployeeName = (assignedTo) => {
    if (!assignedTo) return 'Not assigned'

    if (typeof assignedTo === 'object') {
      return assignedTo.name || 'Not assigned'
    }

    const employee = employees.find(
      emp => emp._id === assignedTo
    )

    return employee?.name || assignedTo
  }

  return (
    <div className="min-h-screen flex bg-[#EBE8D8]">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#455230] text-white p-6 hidden md:block">

        <h1 className="text-2xl font-bold mb-10">
          PULSEWORK<span className="text-[#C8D0B8]">_AI</span>
        </h1>

        <nav className="space-y-4">

          <Link
            to="/dashboard"
            className="block bg-[#637545] p-3 rounded-lg"
          >
            Dashboard
          </Link>

          <Link
            to="/my-tasks"
            className="block p-3 hover:bg-[#637545] rounded-lg"
          >
            My Tasks
          </Link>

          <Link
            to="/create-task"
            className="block p-3 hover:bg-[#637545] rounded-lg"
          >
            Create Task
          </Link>

          <Link
            to="/employees"
            className="block p-3 hover:bg-[#637545] rounded-lg"
          >
            Employees
          </Link>

          <Link
            to="/settings"
            className="block w-full text-left p-3 hover:bg-[#637545] rounded-lg"
          >
            Settings
          </Link>

        </nav>

        {/* LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          className="block w-full text-left mt-20 p-3 hover:bg-[#637545] rounded-lg"
        >
          Logout
        </button>

      </aside>


      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 md:p-10">

        {/* TOP BAR */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-10">

          <div>
            <h2 className="text-3xl font-bold text-[#455230]">
              Dashboard
            </h2>

            <p className="text-gray-600 mt-2">
              Welcome back! Here's your workspace overview.
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Dashboard refreshes automatically every 10 seconds.
            </p>
          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() => fetchDashboardData(true)}
              disabled={refreshing}
              className="border border-[#637545] text-[#455230] px-4 py-2 rounded-lg hover:bg-white disabled:opacity-50"
            >
              {refreshing ? 'Refreshing...' : '↻ Refresh'}
            </button>

            <div className="bg-[#637545] text-white w-11 h-11 rounded-full flex items-center justify-center font-bold">
              A
            </div>

          </div>

        </div>


        {/* LOADING */}
        {loading ? (

          <div className="bg-white p-8 rounded-xl text-center">
            <p className="text-[#455230] font-semibold">
              Loading dashboard data...
            </p>
          </div>

        ) : (

          <>

            {/* ERROR MESSAGE */}
            {error && (
              <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-6">
                {error}
              </div>
            )}


            {/* OVERVIEW CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <p className="text-gray-500">Total Tasks</p>

                <h3 className="text-3xl font-bold text-[#455230] mt-3">
                  {totalTasks}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  All assigned tasks
                </p>
              </div>


              <div className="bg-white p-6 rounded-xl shadow-sm">
                <p className="text-gray-500">Completed Tasks</p>

                <h3 className="text-3xl font-bold text-green-700 mt-3">
                  {completedTasks}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Successfully completed
                </p>
              </div>


              <div className="bg-white p-6 rounded-xl shadow-sm">
                <p className="text-gray-500">In Progress</p>

                <h3 className="text-3xl font-bold text-blue-700 mt-3">
                  {inProgressTasks}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Currently working
                </p>
              </div>


              <div className="bg-white p-6 rounded-xl shadow-sm">
                <p className="text-gray-500">Pending Tasks</p>

                <h3 className="text-3xl font-bold text-orange-600 mt-3">
                  {pendingTasks}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Waiting to start
                </p>
              </div>

            </div>


            {/* EMPLOYEE OVERVIEW */}
            <div className="bg-white p-6 rounded-xl shadow-sm mb-10">

              <h3 className="text-xl font-bold text-[#455230]">
                Employee Overview
              </h3>

              <div className="flex justify-between items-center mt-5">

                <div>
                  <p className="text-gray-500">
                    Total Employees
                  </p>

                  <h3 className="text-3xl font-bold text-[#455230] mt-2">
                    {employees.length}
                  </h3>
                </div>

                <Link
                  to="/employees"
                  className="bg-[#637545] text-white px-5 py-3 rounded-lg hover:bg-[#455230]"
                >
                  Manage Employees
                </Link>

              </div>

            </div>


            {/* TASK COMPLETION PROGRESS */}
            <div className="bg-white p-6 rounded-xl shadow-sm mb-10">

              <div className="flex justify-between items-center mb-4">

                <h3 className="text-xl font-bold text-[#455230]">
                  Task Completion Progress
                </h3>

                <span className="text-lg font-bold text-[#637545]">
                  {completionPercentage}%
                </span>

              </div>

              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">

                <div
                  className="bg-[#637545] h-4 rounded-full transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />

              </div>

              <p className="text-sm text-gray-500 mt-3">
                {completedTasks} out of {totalTasks} tasks completed.
              </p>

            </div>


            {/* QUICK ACTIONS */}
            <div className="bg-white p-6 rounded-xl shadow-sm mb-10">

              <h3 className="text-xl font-bold text-[#455230] mb-5">
                Quick Actions
              </h3>

              <div className="flex flex-wrap gap-4">

                <Link
                  to="/create-task"
                  className="bg-[#637545] text-white px-6 py-3 rounded-lg hover:bg-[#455230]"
                >
                  + Create New Task
                </Link>

                <Link
                  to="/my-tasks"
                  className="border border-[#637545] text-[#455230] px-6 py-3 rounded-lg hover:bg-[#EBE8D8]"
                >
                  View All Tasks
                </Link>

                <Link
                  to="/employees"
                  className="border border-[#637545] text-[#455230] px-6 py-3 rounded-lg hover:bg-[#EBE8D8]"
                >
                  + Add Employee
                </Link>

              </div>

            </div>


            {/* RECENT TASKS */}
            <div className="bg-white p-6 rounded-xl shadow-sm overflow-x-auto">

              <h3 className="text-xl font-bold text-[#455230] mb-6">
                Recent Tasks
              </h3>

              <table className="w-full text-left min-w-[650px]">

                <thead>
                  <tr className="border-b text-gray-500">
                    <th className="py-3">Task</th>
                    <th>Assigned To</th>
                    <th>Priority</th>
                    <th>Due Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {recentTasks.length > 0 ? (

                    recentTasks.map((task) => (

                      <tr
                        key={task._id}
                        className="border-b last:border-0"
                      >

                        <td className="py-4 font-medium text-[#455230]">
                          {task.title}
                        </td>

                        <td>
                          {getEmployeeName(task.assignedTo)}
                        </td>

                        <td>
                          {task.priority || 'Not specified'}
                        </td>

                        <td>
                          {formatDate(task.dueDate)}
                        </td>

                        <td>

                          <span className={`px-3 py-1 rounded-full text-sm ${
                            task.status?.toLowerCase() === 'completed'
                              ? 'bg-green-100 text-green-700'
                              : task.status?.toLowerCase() === 'in progress'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}>
                            {task.status || 'Pending'}
                          </span>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td
                        colSpan="5"
                        className="text-center py-8 text-gray-500"
                      >
                        No tasks available. Create your first task!
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </>

        )}

      </main>

    </div>
  )
}

export default Dashboard;