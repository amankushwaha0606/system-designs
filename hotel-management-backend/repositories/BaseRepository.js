// Base repository with common CRUD operations.
// In production, this would wrap a DB client (Mongoose, Sequelize, Prisma, etc.)

class BaseRepository {
    constructor() {
        this.store = new Map();
        this.nextId = 1;
    }

    generateId() {
        return this.nextId++;
    }

    save(entity) {
        this.store.set(entity.id, entity);
        return entity;
    }

    findById(id) {
        return this.store.get(id) || null;
    }

    findAll() {
        return [...this.store.values()];
    }

    delete(id) {
        return this.store.delete(id);
    }

    findBy(predicate) {
        return [...this.store.values()].filter(predicate);
    }
}

module.exports = BaseRepository;
