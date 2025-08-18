"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodeRepository = void 0;
const codeModel_1 = require("../models/codeModel");
class CodeRepository {
    async addURL(data) {
        const urlData = await codeModel_1.codeModel.create(data);
        return urlData;
    }
    async getUrl(userId, page = 1, limit = 5, search = "") {
        const skip = (page - 1) * limit;
        const query = { userId };
        if (search) {
            query.shortCode = { $regex: search, $options: "i" };
        }
        const urls = await codeModel_1.codeModel
            .find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        const total = await codeModel_1.codeModel.countDocuments(query);
        return { urls, total };
    }
    async findUrlByShortCode(shortCode) {
        const urlData = await codeModel_1.codeModel.findOne({ shortCode });
        return urlData;
    }
    async incrementClicks(id) {
        await codeModel_1.codeModel.updateOne({ _id: id }, { $inc: { clicks: 1 } });
    }
}
exports.CodeRepository = CodeRepository;
