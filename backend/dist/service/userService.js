"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const constant_1 = require("../shared/constant");
const bcrypt_1 = require("../utils/bcrypt");
const customError_1 = require("../utils/customError");
class UserService {
    constructor(_userRepository) {
        this._userRepository = _userRepository;
    }
    async registerUser(data) {
        const alredyExisting = await this._userRepository.findByEmail(data.email);
        if (alredyExisting) {
            throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.EMAIL_EXISTS, constant_1.HTTP_STATUS.CONFLICT);
        }
        let hashedPassword = '';
        if (data.password) {
            hashedPassword = await (0, bcrypt_1.hashPassword)(data.password);
        }
        const newUser = {
            name: data.name,
            email: data.email,
            password: hashedPassword,
        };
        await this._userRepository.createUser(newUser);
    }
    async loginUser(data) {
        const userData = await this._userRepository.findByEmail(data.email);
        if (!userData) {
            throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.EMAIL_NOT_FOUND, constant_1.HTTP_STATUS.UNAUTHORIZED);
        }
        if (userData && userData.password) {
            const valid = await (0, bcrypt_1.comparePassword)(data.password, userData.password);
            if (!valid) {
                throw new customError_1.CustomError(constant_1.ERROR_MESSAGES.INVALID_PASSWORD, constant_1.HTTP_STATUS.UNAUTHORIZED);
            }
        }
        return userData;
    }
}
exports.UserService = UserService;
