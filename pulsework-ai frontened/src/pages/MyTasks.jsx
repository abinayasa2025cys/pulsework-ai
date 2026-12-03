import React, { useState, useEffect } from 'react';
import API from '../services/api';

function MyTasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [editingTask, setEditingTask] = useState(null);
    const [saving, setSaving] = useState(false);

    // Fetch tasks from MongoDB
    const fetchTasks = async () => {
        try {
            const response = await API.get('/tasks');

            setTasks(
                Array.isArray(response.data)
                    ? response.data
                    : response.data.tasks || []
            );

            setError('');
        } catch (err) {
            console.error('Error fetching tasks:', err);

            setError(
                err.response?.data?.message ||
                'Unable to load tasks. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Delete task
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this task?'
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/tasks/${id}`);

            setTasks(prevTasks =>
                prevTasks.filter(task => task._id !== id)
            );

            alert('Task deleted successfully!');
        } catch (err) {
            console.error('Delete Error:', err);

            alert(
                err.response?.data?.message ||
                'Unable to delete task.'
            );
        }
    };

    // Update task status
    const handleStatusChange = async (id, newStatus) => {
        try {
            await API.put(`/tasks/${id}`, {
                status: newStatus
            });

            await fetchTasks();

            alert('Task status updated successfully!');
        } catch (err) {
            console.error('Status Update Error:', err);

            alert(
                err.response?.data?.message ||
                'Unable to update task.'
            );
        }
    };

    // Open Edit Modal
    const handleEdit = (task) => {
        setEditingTask({
            _id: task._id,
            title: task.title || '',
            description: task.description || '',
            priority: task.priority || 'Low',
            dueDate: task.dueDate
                ? new Date(task.dueDate).toISOString().slice(0, 10)
                : '',
            status: task.status || 'Pending'
        });
    };

    // Handle changes in Edit Form
    const handleEditChange = (e) => {
        const { name, value } = e.target;

        setEditingTask(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Save Updated Task
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            const updatedData = {
                title: editingTask.title,
                description: editingTask.description,
                priority: editingTask.priority,
                dueDate: editingTask.dueDate,
                status: editingTask.status
            };

            await API.put(
                `/tasks/${editingTask._id}`,
                updatedData
            );

            alert('Task updated successfully!');

            setEditingTask(null);

            await fetchTasks();

        } catch (err) {
            console.error('Task Update Error:', err);

            alert(
                err.response?.data?.message ||
                'Unable to update task.'
            );
        } finally {
            setSaving(false);
        }
    };

    const inputStyle =
        "w-full rounded-lg border border-[#9BA685] p-3 outline-none focus:border-[#637545]";

    return (
        <div className="min-h-screen bg-[#EBE8D8] p-6 md:p-10">

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-[#455230]">
                    My Tasks
                </h1>

                <p className="mt-2 text-gray-600">
                    View and manage all your assigned tasks.
                </p>
            </div>

            {loading && (
                <p className="font-medium text-[#455230]">
                    Loading tasks...
                </p>
            )}

            {error && (
                <p className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
                    {error}
                </p>
            )}

            {!loading && !error && tasks.length === 0 && (
                <div className="rounded-xl bg-white p-10 text-center shadow">
                    <h2 className="text-xl font-semibold text-[#455230]">
                        No Tasks Found
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Create your first task to see it here.
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                {tasks.map(task => (

                    <div
                        key={task._id}
                        className="rounded-xl bg-white p-6 shadow-md"
                    >

                        <h2 className="mb-3 text-xl font-bold text-[#455230]">
                            {task.title}
                        </h2>

                        <p className="mb-4 text-gray-600">
                            {task.description}
                        </p>

                        <div className="mb-3 text-sm text-gray-600">

                            <p>
                                <strong>Assigned To:</strong>{' '}
                                {task.assignedTo?.name || 'Not assigned'}
                            </p>

                            <p>
                                <strong>Priority:</strong>{' '}
                                {task.priority}
                            </p>

                            <p>
                                <strong>Due Date:</strong>{' '}
                                {task.dueDate
                                    ? new Date(task.dueDate).toLocaleDateString()
                                    : 'Not specified'}
                            </p>

                        </div>

                        <div className="mb-5">

                            <label className="mb-2 block font-semibold text-[#455230]">
                                Task Status
                            </label>

                            <select
                                value={task.status || 'Pending'}
                                onChange={(e) =>
                                    handleStatusChange(
                                        task._id,
                                        e.target.value
                                    )
                                }
                                className={inputStyle}
                            >
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>

                        </div>

                        <div className="flex flex-wrap gap-3">

                            <button
                                onClick={() => handleEdit(task)}
                                className="rounded-lg bg-[#637545] px-5 py-2 text-white hover:bg-[#455230]"
                            >
                                Edit Task
                            </button>

                            <button
                                onClick={() => handleDelete(task._id)}
                                className="rounded-lg bg-red-500 px-5 py-2 text-white hover:bg-red-600"
                            >
                                Delete Task
                            </button>

                        </div>

                    </div>

                ))}

            </div>

            {/* EDIT TASK MODAL */}

            {editingTask && (

                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">

                    <div className="my-8 w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl">

                        <h2 className="mb-6 text-2xl font-bold text-[#455230]">
                            Edit Task
                        </h2>

                        <form
                            onSubmit={handleUpdate}
                            className="space-y-5"
                        >

                            <div>
                                <label className="mb-2 block font-semibold text-[#455230]">
                                    Task Title
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    required
                                    minLength="3"
                                    value={editingTask.title}
                                    onChange={handleEditChange}
                                    className={inputStyle}
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-semibold text-[#455230]">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    required
                                    minLength="10"
                                    rows="4"
                                    value={editingTask.description}
                                    onChange={handleEditChange}
                                    className={inputStyle}
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-semibold text-[#455230]">
                                    Priority
                                </label>

                                <select
                                    name="priority"
                                    value={editingTask.priority}
                                    onChange={handleEditChange}
                                    className={inputStyle}
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block font-semibold text-[#455230]">
                                    Due Date
                                </label>

                                <input
                                    type="date"
                                    name="dueDate"
                                    value={editingTask.dueDate}
                                    onChange={handleEditChange}
                                    className={inputStyle}
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-semibold text-[#455230]">
                                    Task Status
                                </label>

                                <select
                                    name="status"
                                    value={editingTask.status}
                                    onChange={handleEditChange}
                                    className={inputStyle}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>

                            <div className="flex gap-4 pt-3">

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="flex-1 rounded-lg bg-[#637545] py-3 font-semibold text-white hover:bg-[#455230] disabled:opacity-50"
                                >
                                    {saving ? 'Saving...' : 'Save Changes'}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setEditingTask(null)}
                                    className="flex-1 rounded-lg border border-[#637545] py-3 font-semibold text-[#455230] hover:bg-[#EBE8D8]"
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}

export default MyTasks;