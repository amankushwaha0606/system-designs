const StackOverflow = require("./Stackoverflow");

const so = new StackOverflow();

console.log("=== Creating Users ===");
const alice = so.createUser("Alice", "alice@example.com", "Backend engineer");
const bob = so.createUser("Bob", "bob@example.com", "Frontend engineer");
console.log(`Created: ${alice.username} (id ${alice.user_id}), ${bob.username} (id ${bob.user_id})`);

console.log("\n=== Asking a Question ===");
const question = so.createQuestion(
    "How does an LRU cache work?",
    "Looking for an O(1) implementation using a hash map + doubly linked list.",
    ["data-structures", "caching"],
    alice.user_id
);
console.log(`Q#${question.id}: "${question.title}" by user ${question.author}`);

console.log("\n=== Answering the Question ===");
const answer = so.createAnswer(question.id, "Use a Map — it preserves insertion order in JS.", bob.user_id);
console.log(`A#${answer.id} on Q#${answer.question_id} by user ${answer.author}`);

console.log("\n=== Voting ===");
so.vote(alice.user_id, answer.id, "upvote");
console.log(`Bob's reputation after upvote: ${so.getUserProfile(bob.user_id).reputation}`);

try {
    so.vote(alice.user_id, answer.id, "upvote");
} catch (e) {
    console.log(`Correctly blocked duplicate vote: ${e.message}`);
}

console.log("\n=== Accepting the Answer ===");
so.acceptedAnswer(question.id, answer.id);
console.log(`Answer accepted: ${answer.is_accepted}`);
console.log(`Bob's reputation after acceptance: ${so.getUserProfile(bob.user_id).reputation}`);

console.log("\nDone!");
