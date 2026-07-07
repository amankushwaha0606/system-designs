class Question {
    constructor(id, title, description, tags, author) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.tags = tags;
        this.author = author;
        this.created_at = new Date();
        this.updated_at = new Date();
        this.votes = 0;
    }
}

module.exports = Question;
