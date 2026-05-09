const uuid = require('uuid');
const path = require('path');

const {Author, Poem} = require('../models/models');
const ApiError = require('../error/ApiError');

const _transformAuthor = (author) => {
    return {
        id: author.id,
        name: author.name,
        userId: author.userId,
    }
};


class AuthorsController {
    async create(req, res, next) {
        try {
            const {id} = req.user;
            let {name} = req.body;
            
            const candicate = await Author.findOne({where: {userId: id, name}});
            if (candicate) {
                return next(ApiError.badRequest('Такой автор уже существует!'));
            }           

            const author = await Author.create({name, userId: id});            
            return res.json(_transformAuthor(author));

        } catch(err) { 
            next(ApiError.badRequest(err.message));
        }
    }

    async getAll(req, res, next) {
        try {
            const {id} = req.user;
            const authors = await Author.findAll({where:{userId: id}});
            return res.json(authors.map(author => _transformAuthor(author)));

        } catch(err) {
            next(ApiError.badRequest(err.message));
        }
    }

    async getONe(req, res, next) {
        try {
            const {id} = req.params;
            const author = await Author.findOne({where: {userId: req.user.id, id}});
            return res.json(_transformAuthor(author));

        } catch(err) {
            next(ApiError.badRequest(err.message));
        }
    }

    async delete(req, res, next) {
        try {
            const {id} = req.params;           
            await Poem.destroy({where: {userId: req.user.id, authorId: id}});
            await Author.destroy({where: {userId: req.user.id, id}});

            return res.json('Author was deleted');

        } catch(err) {
            next(ApiError.badRequest(err.message));
        }
    }

    async update(req, res, next) {
        try {
            const {id} = req.params;
            const {name} = req.body;

            await Author.update({name}, {where: {userId: req.user.id, id}});
            return res.json('Author was updated');

        } catch(err) {
            next(ApiError.badRequest(err.message));
        }
    }
};

module.exports = new AuthorsController();