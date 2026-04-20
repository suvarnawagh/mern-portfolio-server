const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// GET: सगळे Projects मिळव
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST: नवीन Project Add कर
router.post('/', async (req, res) => {
  const project = new Project({
    title: req.body.title,
    description: req.body.description,
    imageUrl: req.body.imageUrl,
    techStack: req.body.techStack,
    githubLink: req.body.githubLink,
    liveLink: req.body.liveLink
  });

  try {
    const newProject = await project.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;