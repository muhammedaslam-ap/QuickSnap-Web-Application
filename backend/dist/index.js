"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const connectDB_1 = require("./config/connectDB");
const userRoute_1 = __importDefault(require("./routes/userRoute"));
const corsOptionConfiguration_1 = require("./middleware/corsOptionConfiguration");
console.log(corsOptionConfiguration_1.corsOptions);
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const codeRoute_1 = __importDefault(require("./routes/codeRoute"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const codeInjection_1 = require("@/di/codeInjection");
const constant_1 = require("./shared/constant");
(0, connectDB_1.connectDB)();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3001;
app.use((0, cors_1.default)(corsOptionConfiguration_1.corsOptions));
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.json());
const redirectLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    message: {
        success: false,
        message: constant_1.ERROR_MESSAGES.TOO_MANY_REQUESTS,
    },
});
const authLimiter = (0, express_rate_limit_1.default)({
    windowMs: 5 * 60 * 1000,
    max: 100,
    message: {
        success: false,
        message: constant_1.ERROR_MESSAGES.TOO_MANY_REQUESTS,
    },
});
app.get("/:shortCode", redirectLimiter, (req, res) => {
    codeInjection_1.injectedCodeController.redirectUrl(req, res);
});
app.use("/", authLimiter, userRoute_1.default);
app.use("/code", codeRoute_1.default);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
