
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getAllTasksAPI, updateTaskAPI } from '../services/api'

function EditTask() {

    const { id } = useParams()
    const navigate = useNavigate()

    const [taskData, setTaskData] = useState({
        title: '',
        description: '',
        priority: 'Medium',
        status: 'Pending',
        dueDate: ''
    })

    // Get existing task details
    const getTask = async () => {
        try {
            const result = await getAllTasksAPI()

            const task = result.data.find(
                item => item.id === id
            )

            if (task) {
                setTaskData(task)
            }

        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getTask()
    }, [id])

    // Handle input changes
    const handleChange = (e) => {
        setTaskData({
            ...taskData,
            [e.target.name]: e.target.value
        })
    }

    // Update task
    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const result = await updateTaskAPI(id, taskData)

            if (result.status === 200) {
                alert('Task updated successfully!')
                navigate('/all-tasks')
            }

        } catch (error) {
            console.log(error)
            alert('Failed to update task!')
        }
    }

    return (

        <div className="container mt-4">

            <h3 className="mb-4">Edit Task</h3>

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
                        Update Task
                    </button>

                </form>

            </div>

        </div>
    )
}

export default EditTask
