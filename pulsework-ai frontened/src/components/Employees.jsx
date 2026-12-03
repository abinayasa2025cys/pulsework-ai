import { useState, useEffect } from 'react';
import API from '../services/api';

function Employees() {

    const initialEmployee = {
        name: '',
        email: '',
        phone: '',
        department: '',
        designation: ''
    };

    const [employee, setEmployee] = useState(initialEmployee);
    const [employees, setEmployees] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Fetch all employees
    const fetchEmployees = async () => {
        try {
            const response = await API.get('/employees');

            // Supports either an array or an object containing employees
            const data = response.data;
            setEmployees(Array.isArray(data) ? data : data.employees || []);

        } catch (error) {
            console.error('Error fetching employees:', error);
            setMessage(
                error.response?.data?.message || 'Failed to fetch employees.'
            );
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    // Add or Update Employee
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage('');

        try {

            if (editingId) {

                await API.put(`/employees/${editingId}`, employee);

                setMessage('Employee updated successfully!');

                setEditingId(null);

            } else {

                await API.post('/employees', employee);

                setMessage('Employee added successfully!');
            }

            setEmployee(initialEmployee);

            await fetchEmployees();

        } catch (error) {

            setMessage(
                error.response?.data?.message || 'Operation failed.'
            );

        } finally {
            setLoading(false);
        }
    };

    // Edit Employee
    const handleEdit = (emp) => {

        setEmployee({
            name: emp.name || '',
            email: emp.email || '',
            phone: emp.phone || '',
            department: emp.department || '',
            designation: emp.designation || ''
        });

        setEditingId(emp._id);

        setMessage('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Delete Employee
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this employee?'
        );

        if (!confirmDelete) return;

        try {

            await API.delete(`/employees/${id}`);

            setMessage('Employee deleted successfully!');

            await fetchEmployees();

        } catch (error) {

            setMessage(
                error.response?.data?.message || 'Failed to delete employee.'
            );
        }
    };

    // Cancel editing
    const handleCancel = () => {

        setEmployee(initialEmployee);

        setEditingId(null);

        setMessage('');
    };

    return (

        <div className="min-h-screen bg-[#EBE8D8] p-6">

            <div className="max-w-5xl mx-auto">

                {/* Page Heading */}

                <h1 className="text-3xl font-bold text-[#455230] mb-6">
                    Employee Management
                </h1>

                {/* Employee Form */}

                <div className="bg-white p-6 rounded-xl shadow-md mb-8">

                    <h2 className="text-xl font-semibold text-[#455230] mb-5">
                        {editingId ? 'Update Employee' : 'Add New Employee'}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <input
                                type="text"
                                name="name"
                                placeholder="Employee Name"
                                value={employee.name}
                                onChange={handleChange}
                                required
                                className="border p-3 rounded-lg"
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={employee.email}
                                onChange={handleChange}
                                required
                                className="border p-3 rounded-lg"
                            />

                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone Number"
                                value={employee.phone}
                                onChange={handleChange}
                                className="border p-3 rounded-lg"
                            />

                            <input
                                type="text"
                                name="department"
                                placeholder="Department"
                                value={employee.department}
                                onChange={handleChange}
                                className="border p-3 rounded-lg"
                            />

                            <input
                                type="text"
                                name="designation"
                                placeholder="Designation"
                                value={employee.designation}
                                onChange={handleChange}
                                className="border p-3 rounded-lg md:col-span-2"
                            />

                        </div>

                        <div className="flex gap-3 mt-5">

                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-[#637545] text-white px-6 py-3 rounded-lg hover:bg-[#455230] disabled:opacity-50"
                            >
                                {loading
                                    ? 'Please wait...'
                                    : editingId
                                        ? 'Update Employee'
                                        : 'Add Employee'}
                            </button>

                            {editingId && (

                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="bg-gray-400 text-white px-6 py-3 rounded-lg"
                                >
                                    Cancel
                                </button>

                            )}

                        </div>

                    </form>

                    {message && (

                        <p className="mt-4 text-[#455230] font-medium">
                            {message}
                        </p>

                    )}

                </div>

                {/* Employee List */}

                <div className="bg-white p-6 rounded-xl shadow-md">

                    <div className="flex justify-between items-center mb-5">

                        <h2 className="text-xl font-semibold text-[#455230]">
                            Employee List
                        </h2>

                        <span className="bg-[#EBE8D8] px-4 py-2 rounded-lg text-[#455230]">
                            Total: {employees.length}
                        </span>

                    </div>

                    {employees.length === 0 ? (

                        <p className="text-gray-500">
                            No employees found.
                        </p>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead>

                                    <tr className="bg-[#EBE8D8] text-[#455230]">

                                        <th className="p-3">Name</th>
                                        <th className="p-3">Email</th>
                                        <th className="p-3">Phone</th>
                                        <th className="p-3">Department</th>
                                        <th className="p-3">Designation</th>
                                        <th className="p-3">Actions</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {employees.map((emp) => (

                                        <tr
                                            key={emp._id}
                                            className="border-b hover:bg-gray-50"
                                        >

                                            <td className="p-3">
                                                {emp.name}
                                            </td>

                                            <td className="p-3">
                                                {emp.email}
                                            </td>

                                            <td className="p-3">
                                                {emp.phone || '-'}
                                            </td>

                                            <td className="p-3">
                                                {emp.department || '-'}
                                            </td>

                                            <td className="p-3">
                                                {emp.designation || '-'}
                                            </td>

                                            <td className="p-3">

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => handleEdit(emp)}
                                                        className="bg-[#637545] text-white px-3 py-2 rounded-md"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(emp._id)}
                                                        className="bg-red-600 text-white px-3 py-2 rounded-md"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );
}

export default Employees;