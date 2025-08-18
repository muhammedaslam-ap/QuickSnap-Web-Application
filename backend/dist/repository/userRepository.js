"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const userModel_1 = require("../models/userModel");
class UserRepository {
    async createUser(data) {
        const userData = await userModel_1.userModel.create(data);
        return userData;
    }
    async findByEmail(email) {
        const user = await userModel_1.userModel.findOne({ email });
        return user;
    }
}
exports.UserRepository = UserRepository;
