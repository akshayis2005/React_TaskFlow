
import { useEffect, useState } from 'react'
import { getAllTasksAPI } from '../services/api'
import {  deleteTaskAPI } from '../services/api'
import { Link } from 'react-router-dom'

function AllTasks() {

    const [tasks, setTasks] = useState([])
    const [search, setSearch] = useState('')
    const [status, setStatus] = useState('All')

    const getTasks = async () => {
        try {
            const result = await getAllTasksAPI()
            setTasks(result.data)
        }
        catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getTasks()
    }, [])

const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
        'Are you sure you want to delete this task?'
    )

    if (confirmDelete) {

        try {

            await deleteTaskAPI(id)

            setTasks(tasks.filter(task => task.id !== id))

            alert('Task deleted successfully!')

        }
        catch (error) {

            console.log(error)
            alert('Failed to delete task!')

        }

    }

}


    // Search and Filter
    const filteredTasks = tasks.filter(task => {

        const matchSearch = task.title
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchStatus = status === 'All' ||
            task.status === status

        return matchSearch && matchStatus
    })

    return (

        <div className="container-fluid mt-4">

            <h3 className="mb-4">All Tasks</h3>

            {/* Search and Filter */}

            <div className="row mb-4">

                <div className="col-md-8 mb-2">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search tasks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="col-md-4">

                    <select
                        className="form-select"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >

                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>

                    </select>

                </div>

            </div>

            {/* Task List */}

            <div className="row g-3">

                {filteredTasks.length > 0 ? (

                    filteredTasks.map(task => (

                        <div className="col-md-6 col-lg-4" key={task.id}>

                            <div className="task-card">

                                <h5>{task.title}</h5>

                                <p>{task.description}</p>

                                <p>
                                    Priority: {task.priority}
                                </p>

                                <p>
                                    Status: {task.status}
                                </p>

                                <p>
                                    Due Date: {task.dueDate}
                                </p>
                                <Link
    to={`/edit-task/${task.id}`}
    className="btn btn-warning btn-sm me-2"
>
    Edit
</Link>
                                <button
    className="btn btn-danger btn-sm"
    onClick={() => handleDelete(task.id)}
>
    Delete
</button>

                            </div>

                        </div>

                    ))

                ) : (

                    <div className="col-12 text-center">
                        <p>No tasks found!</p>
                    </div>

                )}

            </div>

        </div>
    )
}

export default AllTasks
