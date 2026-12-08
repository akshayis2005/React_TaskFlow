
import { useState } from 'react'
import { addTaskAPI } from '../services/api'
import { useNavigate } from 'react-router-dom'

function AddTask() {

    const navigate = useNavigate()

    const [taskData, setTaskData] = useState({
        title: '',
        description: '',
        priority: 'Medium',
        status: 'Pending',
        dueDate: ''
    })

    const handleChange = (e) => {
        setTaskData({
            ...taskData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const result = await addTaskAPI(taskData)

            if (result.status === 201) {
                alert('Task added successfully!')
                navigate('/')
            }

        } catch (error) {
            console.log(error)
            alert('Something went wrong!')
        }
    }

    return (
        <div className="container mt-4">

            <h3 className="mb-4">Add New Task</h3>

            <div className="card p-4 shadow-sm">

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">
                            Task Title
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            name="title"
                            value={taskData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Description
                        </label>

                        <textarea
                            className="form-control"
                            name="description"
                            value={taskData.description}
                            onChange={handleChange}
                            placeholder="Enter description"
                            rows="3"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Priority
                        </label>

                        <select
                            className="form-select"
                            name="priority"
                            value={taskData.priority}
                            onChange={handleChange}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Status
                        </label>

                        <select
                            className="form-select"
                            name="status"
                            value={taskData.status}
                            onChange={handleChange}
                        >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Due Date
                        </label>

                        <input
                            type="date"
                            className="form-control"
                            name="dueDate"
                            value={taskData.dueDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        Add Task
                    </button>

                </form>

            </div>

        </div>
    )
}

export default AddTask
