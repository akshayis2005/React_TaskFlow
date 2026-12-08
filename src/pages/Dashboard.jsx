
import { useEffect, useState } from 'react'
import { getAllTasksAPI } from '../services/api'

function Dashboard() {

    const [tasks, setTasks] = useState([])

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

    // Calculate task counts
    const totalTasks = tasks.length

    const pendingTasks = tasks.filter(
        task => task.status === 'Pending'
    ).length

    const completedTasks = tasks.filter(
        task => task.status === 'Completed'
    ).length

    return (
        <div>

            <h4 className="mb-4">Overview</h4>

            {/* Summary Cards */}

            <div className="row g-3 mb-4">

                <div className="col-md-4">
                    <div className="summary-card">
                        <h6>Total Tasks</h6>
                        <h2>{totalTasks}</h2>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="summary-card">
                        <h6>Pending Tasks</h6>
                        <h2>{pendingTasks}</h2>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="summary-card">
                        <h6>Completed Tasks</h6>
                        <h2>{completedTasks}</h2>
                    </div>
                </div>

            </div>

            {/* All Tasks */}

            <h4 className="mb-3">Recent Tasks</h4>

            <div className="row g-3">

                {tasks.map(task => (

                    <div className="col-md-6 col-lg-4" key={task.id}>

                        <div className="task-card">

                            <h5>{task.title}</h5>

                            <p>{task.description}</p>

                            <p>Priority: {task.priority}</p>

                            <p>Status: {task.status}</p>

                            <p>Due Date: {task.dueDate}</p>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default Dashboard
