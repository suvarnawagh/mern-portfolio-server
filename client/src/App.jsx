import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [projects, setProjects] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({ title: '', description: '' })

  // Data आणणं
  const fetchProjects = () => {
    axios.get('http://localhost:5000/api/projects')
      .then(res => setProjects(res.data))
      .catch(err => console.log(err))
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  // Delete Function
  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/api/projects/${id}`)
      .then(() => {
        fetchProjects() // Delete झाल्यावर List Refresh कर
      })
      .catch(err => console.log(err))
  }

  // Edit Mode चालू कर
  const startEdit = (project) => {
    setEditingId(project._id)
    setEditData({ title: project.title, description: project.description })
  }

  // Update Function
  const handleUpdate = (id) => {
    axios.put(`http://localhost:5000/api/projects/${id}`, editData)
      .then(() => {
        setEditingId(null)
        fetchProjects() // Update झाल्यावर List Refresh कर
      })
      .catch(err => console.log(err))
  }

  return (
    <div>
      <h1>My MERN Portfolio</h1>
      {projects.map(project => (
        <div key={project._id}>
          {editingId === project._id ? (
            // Edit Mode
            <>
              <input 
                value={editData.title}
                onChange={(e) => setEditData({...editData, title: e.target.value})}
              />
              <textarea 
                value={editData.description}
                onChange={(e) => setEditData({...editData, description: e.target.value})}
              />
              <button onClick={() => handleUpdate(project._id)}>Save</button>
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </>
          ) : (
            // Normal Mode
            <>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <button onClick={() => startEdit(project)}>Edit</button>
              <button onClick={() => handleDelete(project._id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  )
}

export default App