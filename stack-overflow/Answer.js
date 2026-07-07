class Answer {
    constructor(id, question_id, description, author) {
        this.id = id;
        this.question_id = question_id;
        this.description = description;
        this.author = author;
        this.created_at = new Date();
        this.updated_at = new Date();
        this.votes = 0;
        this.is_accepted = false;
    }
}

module.exports = Answer;
