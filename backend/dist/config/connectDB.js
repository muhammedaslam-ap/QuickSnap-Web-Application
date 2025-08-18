"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = connectDB;
const mongoose_1 = __importDefault(require("mongoose"));
async function connectDB() {
    try {
        const dbURL = process.env.MONGO_CONNECTION_STRING;
        if (!dbURL) {
            throw new Error("Connection String is Missing");
        }
        await mongoose_1.default.connect(dbURL);
        console.log("Database Conected Successfully");
    }
    catch (error) {
        console.error(error);
    }
}
