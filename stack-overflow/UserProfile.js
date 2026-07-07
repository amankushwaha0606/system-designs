class UserProfile {
    constructor(user_id, username, reputation, email) {
        this.user_id = user_id;
        this.username = username;
        this.reputation = reputation;
        this.email = email;
        this.created_at = new Date();
        this.updated_at = new Date();
        this.bio = "";
        this.profile_picture = "";
    }
}

module.exports = UserProfile;
