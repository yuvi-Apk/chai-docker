import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());

app.use(cors(
    {
        origin: [
            "http://localhost:3000", // Next.js / Bun React
            "http://localhost:3001",
            "http://localhost:3002",
            "http://localhost:5173", // Vite
            "http://localhost:5174",

            // add production url
        ],
        credentials: true, //accepts cookies authentication headers
    }
))

app.get("/api/message", (req, res) => {
    return res.status(200).json({
        "message": "server is responding correctly !"
    })
})
const PORT = 4000;
app.listen(PORT, "0.0.0.0",() => {
    console.log(`Server is running at ${PORT}`)
})