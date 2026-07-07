/*

STACK OVERFLOW CLONE

requirements
1. create questions, answers
2. vote upvotes downvotes
3. searrch for questions and answers
4. user profile and most viewed questions | answers
5. handle concurrent users and real time updates

- QUESTIONS
    - id
    - title
    - description
    - tags
    - author
    - created_at
    - updated_at
    - votes

- ANSWERS
    - id
    - question_id
    - description
    - author
    - created_at
    - updated_at
    - votes
    - is_accepted

- USER PROFILES
    - id
    - name
    - email
    - created_at
    - updated_at
    - bio
    - reputation
    - profile_picture

- VOTING SYSTEM
    - user_id
    - reference_id (question_id or answer_id)
    - vote_type (upvote/downvote)

- QUESTION AND ANSWER MANAGEMENT // static class

    - questions Map<question_id, Question>
    - answers Map<answer_id, Answer>
    - users Map<user_id, User>
    - votes Map<reference_id, Map<user_id, vote_type>>

    - vote(user_id, reference_id, vote_type)

    - searchQuestions(query) → Question[]
    - searchAnswers(query) → Answer[]
    - createUser(name, email, bio) → User

    - createQuestion(title, description, tags, author) → Question
    - createAnswer(question_id, description, author) → Answer
    - editQuestion(question_id, title, description, tags)
    - editAnswer(answer_id, description)
    - deleteQuestion(question_id)
    - deleteAnswer(answer_id)

    - acceptedAnswer(question_id, answer_id)
    - reputateUser(user_id, delta) // delta can be positive or negative based on upvote/downvote and accepted answer

    - getMostViewedQuestions()
    - getMostViewedAnswers()
    - getUserProfile(user_id)






*/
