
const express = require("express");
const { execFile } = require("child_process");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/api/analyze", (req, res) => {
    const { name, roll, marks } = req.body;

    if (
        !name || !roll ||
        !Array.isArray(marks) ||
        marks.length !== 5 ||
        marks.some(m => !Number.isInteger(m) || m < 0 || m > 100)
    ) {
        return res.status(400).json({
            error: "Enter valid details and 5 marks between 0 and 100."
        });
    }

    execFile(
        path.join(__dirname, "marks"),
        marks.map(String),
        (error, stdout) => {
            if (error) {
                return res.status(500).json({
                    error: "C program could not run."
                });
            }

            const [total, percentage, grade, result] =
                stdout.trim().split(",");

            res.json({
                name,
                roll,
                marks,
                total: Number(total),
                percentage: Number(percentage),
                grade,
                result
            });
        }
    );
});

app.get("/health", (req, res) => {
    res.send("Student Marks Analyser is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});
