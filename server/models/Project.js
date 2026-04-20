const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  techStack: {
    type: [String], // ['React', 'Node.js', 'MongoDB'] असं
    required: true
  },
  githubLink: {
    type: String
  },
  liveLink: {
    type: String
  }
}, {
  timestamps: true // createdAt, updatedAt आपोआप येईल
});

module.exports = mongoose.model('Project', projectSchema);