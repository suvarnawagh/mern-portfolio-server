const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

// Project Schema + Model
const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String
})
const Project = mongoose.model('Project', ProjectSchema)

// API Route
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find({})
    res.status(200).json(projects) 
  } catch (err) {
    console.log('Route Error:', err.message)
    res.status(500).json({ message: err.message })
  }
})
// DELETE Route - Project उडवायला
app.delete('/api/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Project.findByIdAndDelete(id);
    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT Route - Project Update करायला
app.put('/api/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProject = await Project.findByIdAndUpdate(id, req.body, { new: true });
    res.json(updatedProject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// सगळ्यात महत्वाचा बदल इथे आहे 👇
// आधी DB Connect कर, मगच Server चालू कर
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected')
    app.listen(5000, () => {
      console.log('Server is running on http://localhost:5000')
    })
  })
  .catch(err => console.log('MongoDB Connection Error:', err))