import dotenv from "dotenv";
dotenv.config();


import express, { Express } from "express";
import cors from "cors";
import { connectDB } from "./config/connectDB";
import Routes from "./routes/userRoute";


import { corsOptions } from "./middleware/corsOptionConfiguration";
console.log(corsOptions);
import cookieParser from "cookie-parser";
import codeRoute from "./routes/codeRoute";
import rateLimit from "express-rate-limit";
import { injectedCodeController } from "@/di/codeInjection";
import { ERROR_MESSAGES } from "./shared/constant";

connectDB();

const app: Express = express();
const PORT = process.env.PORT || 3001;

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());

const redirectLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 1000, 
  message: {
    success: false,
    message: ERROR_MESSAGES.TOO_MANY_REQUESTS,
  },
});

const authLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, 
  max: 100, 
  message: {
    success: false,
    message: ERROR_MESSAGES.TOO_MANY_REQUESTS,
  },
});

app.get("/:shortCode", redirectLimiter, (req, res) => {
  injectedCodeController.redirectUrl(req, res);
});

app.use("/", authLimiter, Routes);
app.use("/code", codeRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
