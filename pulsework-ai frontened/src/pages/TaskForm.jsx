import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import API from '../services/api'

// TASK VALIDATION
const taskSchema = z.object({
  taskTitle: z.string().min(3, 'Task title must contain at least 3 characters'),

  description: z.string().min(10, 'Description must contain at least 10 characters'),

  assignedEmployee: z.string().min(1, 'Please select an employee'),

  priority: z.string().min(1, 'Please select priority'),

  dueDate: z.string().min(1, 'Please select a due date'),

  category: z.string().min(1, 'Please select a category'),

  startDate: z.string().min(1, 'Please select a start date'),

  estimatedHours: z.number()
    .min(1, 'Minimum 1 hour is required')
    .max(500, 'Maximum 500 hours allowed'),

  taskStatus: z.string().min(1, 'Please select task status'),

  teamMembers: z.array(z.string()).optional(),

  attachments: z.any().optional(),

  additionalNotes: z.string().optional()
})

function TaskForm() {

  // EMPLOYEE STATE
  const [employees, setEmployees] = useState([])

  // MODAL STATE
  const [showEmployeeModal, setShowEmployeeModal] = useState(false)

  // LOADING STATE
  const [loading, setLoading] = useState(false)

  // NEW EMPLOYEE DETAILS
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    email: '',
    phone: '',
    designation: '',
    department: ''
  })

  // FETCH EMPLOYEES FROM DATABASE
  const fetchEmployees = async () => {
    try {
      const response = await API.get('/employees')

      const employeeData = Array.isArray(response.data)
        ? response.data
        : response.data.employees || []

      setEmployees(employeeData)

    } catch (error) {
      console.error('Error fetching employees:', error)
      alert('Unable to load employees. Please login again.')
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  // REACT HOOK FORM
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(taskSchema),

    defaultValues: {
      taskStatus: 'Pending',
      teamMembers: []
    }
  })

  // ADD NEW EMPLOYEE TO DATABASE
  const handleAddEmployee = async (e) => {
    e.preventDefault()

    const name = newEmployee.name.trim()
    const email = newEmployee.email.trim()

    if (
      !name ||
      !email ||
      !newEmployee.designation ||
      !newEmployee.department
    ) {
      alert('Please fill all employee details.')
      return
    }

    try {
      const employeeData = {
        name,
        email,
        phone: newEmployee.phone,
        designation: newEmployee.designation,
        department: newEmployee.department
      }

      await API.post('/employees', employeeData)

      alert('Employee added successfully!')

      setNewEmployee({
        name: '',
        email: '',
        phone: '',
        designation: '',
        department: ''
      })

      setShowEmployeeModal(false)

      // REFRESH EMPLOYEE LIST
      fetchEmployees()

    } catch (error) {
      console.error('Employee Creation Error:', error)

      alert(
        error.response?.data?.message ||
        'Failed to add employee.'
      )
    }
  }

  // SUBMIT TASK TO DATABASE
  const onSubmit = async (data) => {

    try {
      setLoading(true)

      const taskData = {
        title: data.taskTitle,
        description: data.description,
        assignedTo: data.assignedEmployee,
        priority: data.priority,
        status: data.taskStatus,
        dueDate: data.dueDate
      }

      const response = await API.post('/tasks', taskData)

      console.log('Task Created:', response.data)

      alert('Task Created Successfully!')

      reset({
        taskStatus: 'Pending',
        teamMembers: []
      })

    } catch (error) {
      console.error('Task Creation Error:', error)

      alert(
        error.response?.data?.message ||
        'Failed to create task. Please try again.'
      )

    } finally {
      setLoading(false)
    }
  }

  // STYLES
  const inputStyle =
    "w-full p-3 border border-[#9BA685] rounded-xl outline-none focus:ring-2 focus:ring-[#637545]"

  const labelStyle =
    "block text-[#455230] font-semibold mb-2"

  const errorStyle =
    "text-red-500 text-sm mt-1"

  return (

    <div className="min-h-screen bg-[#EBE8D8] py-10 px-4">

      {/* MAIN TASK FORM */}

      <div className="max-w-4xl mx-auto bg-white p-8 md:p-10 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold text-[#455230] mb-2">
          Create New Task
        </h1>

        <p className="text-[#637545] mb-10">
          Assign and manage your team's tasks efficiently.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-7">

          {/* TASK TITLE */}

          <div>
            <label className={labelStyle}>
              Task Title
            </label>

            <input
              type="text"
              placeholder="Enter task title"
              {...register('taskTitle')}
              className={inputStyle}
            />

            <p className={errorStyle}>
              {errors.taskTitle?.message}
            </p>
          </div>

          {/* DESCRIPTION */}

          <div>
            <label className={labelStyle}>
              Description
            </label>

            <textarea
              rows="4"
              placeholder="Describe your task"
              {...register('description')}
              className={inputStyle}
            />

            <p className={errorStyle}>
              {errors.description?.message}
            </p>
          </div>

          {/* ASSIGNED EMPLOYEE */}

          <div>

            <div className="flex justify-between items-center mb-2">

              <label className={labelStyle}>
                Assigned Employee
              </label>

              <button
                type="button"
                onClick={() => setShowEmployeeModal(true)}
                className="text-[#637545] font-semibold hover:underline"
              >
                + Add Employee
              </button>

            </div>

            <select
              {...register('assignedEmployee')}
              className={inputStyle}
            >

              <option value="">
                Select Employee
              </option>

              {employees.map((employee) => (
                <option key={employee._id} value={employee._id}>
                  {employee.name} - {employee.designation}
                </option>
              ))}

            </select>

            <p className={errorStyle}>
              {errors.assignedEmployee?.message}
            </p>

            {employees.length === 0 && (
              <p className="text-gray-500 text-sm mt-2">
                No employees found. Please add an employee first.
              </p>
            )}

          </div>

          {/* PRIORITY AND CATEGORY */}

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <label className={labelStyle}>
                Priority
              </label>

              <select
                {...register('priority')}
                className={inputStyle}
              >
                <option value="">Select Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <p className={errorStyle}>
                {errors.priority?.message}
              </p>

            </div>

            <div>

              <label className={labelStyle}>
                Category
              </label>

              <select
                {...register('category')}
                className={inputStyle}
              >
                <option value="">Select Category</option>
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Testing">Testing</option>
                <option value="Documentation">Documentation</option>
              </select>

              <p className={errorStyle}>
                {errors.category?.message}
              </p>

            </div>

          </div>

          {/* START DATE AND DUE DATE */}

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <label className={labelStyle}>
                Start Date
              </label>

              <input
                type="date"
                {...register('startDate')}
                className={inputStyle}
              />

              <p className={errorStyle}>
                {errors.startDate?.message}
              </p>

            </div>

            <div>

              <label className={labelStyle}>
                Due Date
              </label>

              <input
                type="date"
                {...register('dueDate')}
                className={inputStyle}
              />

              <p className={errorStyle}>
                {errors.dueDate?.message}
              </p>

            </div>

          </div>

          {/* ESTIMATED HOURS AND STATUS */}

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <label className={labelStyle}>
                Estimated Hours
              </label>

              <input
                type="number"
                min="1"
                max="500"
                placeholder="Example: 5"
                {...register('estimatedHours', {
                  valueAsNumber: true
                })}
                className={inputStyle}
              />

              <p className={errorStyle}>
                {errors.estimatedHours?.message}
              </p>

            </div>

            <div>

              <label className={labelStyle}>
                Task Status
              </label>

              <select
                {...register('taskStatus')}
                className={inputStyle}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              <p className={errorStyle}>
                {errors.taskStatus?.message}
              </p>

            </div>

          </div>

          {/* ADDITIONAL TEAM MEMBERS */}

          <div>

            <label className={labelStyle}>
              Additional Team Members
            </label>

            <select
              multiple
              {...register('teamMembers')}
              className={`${inputStyle} h-32`}
            >

              {employees.map((employee) => (
                <option key={employee._id} value={employee._id}>
                  {employee.name} - {employee.designation}
                </option>
              ))}

            </select>

            <p className="text-gray-500 text-sm mt-2">
              Hold Ctrl (Windows) or Command (Mac) to select multiple employees.
            </p>

          </div>

          {/* FILE ATTACHMENTS */}

          <div>

            <label className={labelStyle}>
              Upload Attachments
            </label>

            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
              {...register('attachments')}
              className={`${inputStyle} file:mr-4 file:rounded-lg file:border-0 file:bg-[#637545] file:px-4 file:py-2 file:text-white`}
            />

            <p className="text-gray-500 text-sm mt-2">
              Upload PDF, DOCX or image files.
            </p>

          </div>

          {/* ADDITIONAL NOTES */}

          <div>

            <label className={labelStyle}>
              Additional Notes
            </label>

            <textarea
              rows="4"
              placeholder="Enter additional instructions or information..."
              {...register('additionalNotes')}
              className={inputStyle}
            />

          </div>

          {/* FORM BUTTONS */}

          <div className="flex flex-col sm:flex-row gap-4">

            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-[#637545] text-white py-3 rounded-xl font-semibold hover:bg-[#455230] transition disabled:opacity-50"
            >
              {loading ? 'Creating Task...' : 'Create Task →'}
            </button>

            <button
              type="button"
              onClick={() => reset({
                taskStatus: 'Pending',
                teamMembers: []
              })}
              className="flex-1 border border-[#637545] text-[#455230] py-3 rounded-xl font-semibold hover:bg-[#EBE8D8] transition"
            >
              Clear Form
            </button>

          </div>

        </form>

      </div>


      {/* ADD NEW EMPLOYEE MODAL */}

      {showEmployeeModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 py-6">

          <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">

            {/* MODAL HEADER */}

            <div className="flex justify-between items-center mb-6">

              <div>

                <h2 className="text-2xl font-bold text-[#455230]">
                  Add New Employee
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Enter the employee details below.
                </p>

              </div>

              <button
                type="button"
                onClick={() => setShowEmployeeModal(false)}
                className="text-gray-500 text-3xl hover:text-red-500"
              >
                ×
              </button>

            </div>

            {/* EMPLOYEE FORM */}

            <form
              onSubmit={handleAddEmployee}
              className="space-y-5"
            >

              {/* EMPLOYEE NAME */}

              <div>

                <label className={labelStyle}>
                  Employee Name
                </label>

                <input
                  type="text"
                  required
                  minLength="3"
                  placeholder="Enter employee name"
                  value={newEmployee.name}
                  onChange={(e) =>
                    setNewEmployee({
                      ...newEmployee,
                      name: e.target.value
                    })
                  }
                  className={inputStyle}
                />

              </div>

              {/* EMAIL */}

              <div>

                <label className={labelStyle}>
                  Email Address
                </label>

                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={newEmployee.email}
                  onChange={(e) =>
                    setNewEmployee({
                      ...newEmployee,
                      email: e.target.value
                    })
                  }
                  className={inputStyle}
                />

              </div>

              {/* PHONE */}

              <div>

                <label className={labelStyle}>
                  Phone Number
                </label>

                <input
                  type="tel"
                  placeholder="Enter phone number"
                  value={newEmployee.phone}
                  onChange={(e) =>
                    setNewEmployee({
                      ...newEmployee,
                      phone: e.target.value
                    })
                  }
                  className={inputStyle}
                />

              </div>

              {/* DESIGNATION */}

              <div>

                <label className={labelStyle}>
                  Role / Designation
                </label>

                <input
                  type="text"
                  required
                  placeholder="Example: Software Developer"
                  value={newEmployee.designation}
                  onChange={(e) =>
                    setNewEmployee({
                      ...newEmployee,
                      designation: e.target.value
                    })
                  }
                  className={inputStyle}
                />

              </div>

              {/* DEPARTMENT */}

              <div>

                <label className={labelStyle}>
                  Department
                </label>

                <select
                  required
                  value={newEmployee.department}
                  onChange={(e) =>
                    setNewEmployee({
                      ...newEmployee,
                      department: e.target.value
                    })
                  }
                  className={inputStyle}
                >

                  <option value="">
                    Select Department
                  </option>

                  <option value="IT">IT</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="HR">Human Resources</option>
                  <option value="Finance">Finance</option>
                  <option value="Testing">Testing</option>

                </select>

              </div>

              {/* MODAL BUTTONS */}

              <div className="flex flex-col sm:flex-row gap-4 pt-3">

                <button
                  type="submit"
                  className="flex-1 bg-[#637545] text-white py-3 rounded-xl font-semibold hover:bg-[#455230] transition"
                >
                  Save Employee
                </button>

                <button
                  type="button"
                  onClick={() => setShowEmployeeModal(false)}
                  className="flex-1 border border-[#637545] text-[#455230] py-3 rounded-xl font-semibold hover:bg-[#EBE8D8] transition"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  )
}

export default TaskForm