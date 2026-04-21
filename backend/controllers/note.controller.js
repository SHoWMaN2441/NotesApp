const Note = require('../models/note.model');

exports.createNote = async (req, res) => {
  try {
    const { title, content, image, userId } = req.body;

    const note = await Note.create({
      title,
      content,
      image,
      userId,
    });

    res.json(note);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.getNotes = async (req, res) => {
  try {
    const { search, archived, userId } = req.query;

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    let filter = {
      isDeleted: false,
      userId,
    };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    if (archived === 'true') {
      filter.isArchived = true;
    } else if (archived === 'false') {
      filter.isArchived = false;
    }

    const notes = await Note.find(filter).sort({ isPinned: -1 });

    res.json(notes);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// UPDATE
exports.updateNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(note);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// DELETE → TRASH
exports.deleteNote = async (req, res) => {
  try {
    await Note.findByIdAndUpdate(req.params.id, { isDeleted: true });
    res.json({ message: 'Deleted' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// PIN
exports.togglePin = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    note.isPinned = !note.isPinned;
    await note.save();
    res.json(note);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// ARCHIVE
exports.archiveNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    note.isArchived = !note.isArchived;
    await note.save();
    res.json(note);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// RESTORE
exports.restoreNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { isDeleted: false },
      { new: true }
    );

    res.json(note);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// CLEAR TRASH
exports.clearTrash = async (req, res) => {
  try {
    const { userId } = req.query;

    await Note.deleteMany({
      isDeleted: true,
      userId,
    });

    res.json({ message: 'Trash cleared' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// DUPLICATE
exports.duplicateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    const newNote = new Note({
      title: note.title + ' (Copy)',
      content: note.content,
      image: note.image,
      userId: note.userId,
      isPinned: false,
      isArchived: false,
      isDeleted: false,
    });

    await newNote.save();

    res.json(newNote);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// GET TRASH (FIX 🔥)
exports.getTrash = async (req, res) => {
  try {
    const { userId } = req.query;

    const notes = await Note.find({
      isDeleted: true,
      userId,
    });

    res.json(notes);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// GET RECENT (FIX 🔥)
exports.recentNotes = async (req, res) => {
  try {
    const { userId } = req.query;

    const notes = await Note.find({
      userId,
      isDeleted: false,
    })
      .sort({ updatedAt: -1 })
      .limit(5);

    res.json(notes);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
