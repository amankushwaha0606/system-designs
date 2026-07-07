const Question = require("./Question");
const Answer = require("./Answer");
const UserProfile = require("./UserProfile");
const Voting = require("./Voting");

class StackOverflow {
    constructor() {
        // Questions and answers share one ID sequence (both are "postable" and
        // both get voted on by reference_id) so a question and an answer can
        // never collide on the same id and get misattributed in vote().
        this.nextPostId = 1;
        this.nextUserId = 1;
        this.nextVoteId = 1;
        this.questions = new Map(); // question_id -> Question
        this.answers = new Map(); // answer_id -> Answer
        this.userProfiles = new Map(); // user_id -> UserProfile
        this.votes = new Map(); // reference_id -> Map<user_id, vote_type>
    }

    createQuestion(title, description, tags, author) {
        const question_id = this.nextPostId++;
        const question = new Question(question_id, title, description, tags, author);
        this.questions.set(question_id, question);
        return question;
    }

    createAnswer(question_id, description, author) {
        const answer_id = this.nextPostId++;
        const answer = new Answer(answer_id, question_id, description, author);
        this.answers.set(answer_id, answer);
        return answer;
    }

    createUser(name, email, bio) {
        const user_id = this.nextUserId++;
        const userProfile = new UserProfile(user_id, name, 0, email);
        this.userProfiles.set(user_id, userProfile);
        return userProfile;
    }

    vote(user_id, reference_id, vote_type) {
        if(this.votes.has(reference_id) && this.votes.get(reference_id).has(user_id)) {
            throw new Error("User has already voted on this item.");
        }
        const vote_id = this.nextVoteId++;
        const vote = new Voting(vote_id,reference_id, user_id, vote_type);

        const voteMap = this.votes.get(reference_id) || new Map();
        voteMap.set(user_id, vote_type);

        this.votes.set(reference_id, voteMap);

        if (this.questions.has(reference_id)) {
            const question = this.questions.get(reference_id);
            question.votes = question.votes + (vote_type === "upvote" ? 1 : -1);
            this.reputateUser(question.author, vote_type === "upvote" ? 5 : -2);
        } else if (this.answers.has(reference_id)) {
            const answer = this.answers.get(reference_id);
            answer.votes = answer.votes + (vote_type === "upvote" ? 1 : -1);
            this.reputateUser(answer.author, vote_type === "upvote" ? 5 : -2);
        }


        return vote;
    }

    reputateUser(user_id, delta) {
        const userProfile = this.userProfiles.get(user_id);
        if (userProfile) {
            userProfile.reputation += delta;
        }
    }

    acceptedAnswer(question_id, answer_id) {
        const question = this.questions.get(question_id);
        const answer = this.answers.get(answer_id);
        if (question && answer && answer.question_id === question_id) {
            answer.is_accepted = true;
            this.reputateUser(answer.author, 15); // accepted-answer bonus
        }
    }

    getUserProfile(user_id) {
        return this.userProfiles.get(user_id);
    }
}

module.exports = StackOverflow;
