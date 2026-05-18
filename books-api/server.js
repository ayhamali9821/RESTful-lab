import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import bookRoutes from "./routes/books.js";
import pgClient from "./db.js";

const app = express();

dotenv.config();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

const PORT = process.env.PORT;

app.get("/", (req, res) => {
    res.send("home route");
});

app.use("/api/books", bookRoutes);

pgClient.connect().then(() => {
    app.listen(PORT, () => {
        console.log(`Listening on PORT ${PORT}`);
    });
});