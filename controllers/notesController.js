const {Note} = require('../models/models');

class NotesController {
  // Создать заметку
  async createNote(req, res) {
    try {
      const {id} = req.user;
      const { title, content } = req.body;
      const note = await Note.create({
        title,
        content,
        userId: id,
      });
      res.status(201).json(note);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при создании заметки' });
    }
  }

  // Получить все заметки
  async getAllNotes(req, res) {
    try {
      const {id} = req.user;
      const notes = await Note.findAll({where: {userId: id}});
      res.json(notes);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при получении заметок' });
    }
  }

  // Получить одну заметку
  async getNoteById(req, res) {
    try {
      const {id} = req.params;
      const note = await Note.findOne({where: {userId: req.user.id, id}});
      if (!note) {
        return res.status(404).json({ error: 'Заметка не найдена' });
      }
      res.json(note);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при получении заметки' });
    }
  }

  // Обновить заметку
  async updateNote(req, res) {
    try {
      const { id } = req.params;
      const { title, content } = req.body;
      
      const note = await Note.findByPk(id);
      if (!note) {
        return res.status(404).json({ error: 'Заметка не найдена' });
      }

      await note.update({
        title: title !== undefined ? title : note.title,
        content: content !== undefined ? content : note.content,
      });

      res.json(note);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при обновлении заметки' });
    }
  }

  // Удалить заметку 
  async deleteNote(req, res) {
    try {
      const {id} = req.params;
      await Note.destroy({where: {userId: req.user.id, id}});
      return res.json('Заметка удалена');

    } catch(err) {
        return res.status(400).json({message: "Что-то пошло не так на этапе delete"});
    }
  }
}

module.exports = new NotesController();