
import axios from 'axios'

const commonAPI = axios.create({
    baseURL: 'http://localhost:3000'
})

export default commonAPI


export const getAllTasksAPI = () => {
    return commonAPI.get('/tasks')
}


export const addTaskAPI = (taskData) => {
    return commonAPI.post('/tasks', taskData)
}


export const deleteTaskAPI = (id) => {
    return commonAPI.delete(`/tasks/${id}`)
}


export const updateTaskAPI = (id, taskData) => {
    return commonAPI.put(`/tasks/${id}`, taskData)
}
