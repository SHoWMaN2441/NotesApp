const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    userId: String,
    title: String,
    content: String,
    tags: [String],
    category: String,

    image: {
      type: String,
      default: '',
    },

    isPinned: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },

    lastEdited: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', noteSchema);
