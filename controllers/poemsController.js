const {Poem} = require('../models/models');

class PoemsController {
  // Создать заметку
  async createPoem(req, res) {
    try {
      const {id} = req.user;
      const { title, content, html_content } = req.body;
      const poem = await Poem.create({
        title,
        content,
        html_content,
        userId: id,
      });
      res.status(201).json(poem);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при создании стихотворения' });
    }
  }

  // Получить все заметки
  async getAllPoems(req, res) {
    try {
      const {id} = req.user;
      const poems = await Poem.findAll({where: {userId: id}});
      res.json(poems);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при получении стихотворений' });
    }
  }

  // Получить одну заметку
  async getPoemById(req, res) {
    try {
      const {id} = req.params;
      const poem = await Poem.findOne({where: {userId: req.user.id, id}});
      if (!poem) {
        return res.status(404).json({ error: 'Стихотворение не найдено' });
      }
      res.json(poem);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при получении стихотворения' });
    }
  }

  // Обновить заметку
  async updatePoem(req, res) {
    try {
      const { id } = req.params;
      const { title, content, html_content } = req.body;
      
      const poem = await Poem.findByPk(id);
      if (!poem) {
        return res.status(404).json({ error: 'Стихотворение не найдено' });
      }

      await poem.update({
        title: title !== undefined ? title : poem.title,
        content: content !== undefined ? content : poem.content,
        html_content: html_content !== undefined ? html_content : poem.html_content,
      });

      res.json(poem);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при обновлении стихотворения' });
    }
  }

  // Удалить заметку 
  async deletePoem(req, res) {
    try {
      const {id} = req.params;
      await Poem.destroy({where: {userId: req.user.id, id}});
      return res.json('Стихотворение удалено');

    } catch(err) {
        return res.status(400).json({message: "Что-то пошло не так на этапе delete"});
    }
  }
}

module.exports = new PoemsController();