let express = require("express");
let cors = require("cors");

let sequelize = require("./config/database");
let Task = require("./models/Task");

let tasksRoutes = require("./routes/tasks");

let app = express();

app.use(cors());
app.use(express.json());

app.use("/tasks", tasksRoutes);

app.get("/", function (req, res) {
    res.json({
        message: "API running",
    });
});

sequelize
    .sync()
    .then(function () {
        console.log("Database connected");

        app.listen(5000, function () {
            console.log("Server running on port 5000");
        });
    })
    .catch(function (err) {
        console.log(err);
    });
