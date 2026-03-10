require("dotenv").config();
const express = require("express");
const cors = require("cors"); //Cross-Origin Resource Sharing (CORS)
const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use (express.json());
const todoRoutes = require("./routes/todoRoutes");
app.use("/todos", todoRoutes);



app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});