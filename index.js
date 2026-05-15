const express = require("express");
const path = require("path");

const app = express();

// folder called "public" will hold your static files
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 1234;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});