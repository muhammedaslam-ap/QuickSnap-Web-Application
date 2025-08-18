"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodeService = void 0;
class CodeService {
    constructor(_codeRepository) {
        this._codeRepository = _codeRepository;
    }
    async addURL(data) {
        const urlData = await this._codeRepository.addURL(data);
        return urlData;
    }
    async getUrl(userId, page = 1, limit = 5, search = "") {
        const { urls, total } = await this._codeRepository.getUrl(userId, page, limit, search);
        return { urls, total };
    }
    async findUrlByShortCode(shortCode) {
        const urlData = await this._codeRepository.findUrlByShortCode(shortCode);
        return urlData;
    }
    async incrementClicks(id) {
        await this._codeRepository.incrementClicks(id);
    }
}
exports.CodeService = CodeService;
