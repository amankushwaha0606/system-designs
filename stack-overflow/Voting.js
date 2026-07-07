class Voting {
    constructor(id, reference_id, user_id, vote_type) {
        this.id = id;
        this.user_id = user_id;
        this.reference_id = reference_id;
        this.vote_type = vote_type;
    }
}

module.exports = Voting;
