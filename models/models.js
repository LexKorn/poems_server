const sequelize = require('../db');
const {DataTypes} = require('sequelize');

const User = sequelize.define('user', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    email: {type: DataTypes.STRING, unique: true},
    password: {type: DataTypes.STRING},
    isActivated: {type: DataTypes.BOOLEAN, default: false},
    activationLink: {type: DataTypes.STRING}
});

const Author = sequelize.define('author', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    name: {type: DataTypes.STRING, allowNull: false}
});

const Poem = sequelize.define('poem', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    title: {type: DataTypes.STRING(255), allowNull: false, defaultValue: ''},
    content: {type: DataTypes.TEXT, allowNull: false},
    html_content: {type: DataTypes.TEXT, allowNull: true},
}, {
    // Добавьте эту секцию для правильного сохранения HTML
    charset: 'utf8mb4',
    collate: 'utf8mb4_unicode_ci',
});

const Note = sequelize.define('note', {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    title: {type: DataTypes.STRING(255), allowNull: false, defaultValue: ''},
    content: {type: DataTypes.TEXT, allowNull: false},
});


User.hasMany(Author);
Author.belongsTo(User);

User.hasMany(Poem);
Poem.belongsTo(User);

User.hasMany(Note);
Note.belongsTo(User);

Author.hasMany(Poem);
Poem.belongsTo(Author);

Author.hasMany(Note);
Note.belongsTo(Author);


module.exports = {
    User,     
    Author,
    Poem,
    Note
};