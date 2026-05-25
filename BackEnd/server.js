const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let deploymentHistory = [];

// Home Route
app.get("/", (req, res) => {
    res.send("DevOps Backend Running 🚀");
});

// History Route
app.get("/history", (req, res) => {

    res.json({
        history: [...deploymentHistory].reverse()
    });

});

// Deploy Route
app.post("/deploy", (req, res) => {

    const repo = req.body.repo;

    if (!repo) {

        return res.status(400).json({
            success: false,
            error: "Repository URL is required"
        });

    }

    const deploymentId = Date.now();

    const deployment = {

        id: deploymentId,

        repoName: repo.split("/").pop(),

        status: "Deploying",

        logs: [],

        error: null

    };

    deployment.logs.push({

        time: new Date(),

        message: "Starting deployment..."

    });

    deploymentHistory.push(deployment);

    res.json({

        success: true,

        deploymentId,

        message: "Deployment started 🚀"

    });

    // Fake Deployment Steps

    setTimeout(() => {

        deployment.logs.push({

            time: new Date(),

            message: "Cloning repository..."

        });

    }, 2000);

    setTimeout(() => {

        deployment.logs.push({

            time: new Date(),

            message: "Installing dependencies..."

        });

    }, 4000);

    setTimeout(() => {

        deployment.logs.push({

            time: new Date(),

            message: "Running application..."

        });

    }, 6000);

    setTimeout(() => {

        deployment.logs.push({

            time: new Date(),

            message: "Deployment successful 🚀"

        });

        deployment.status = "Success";

    }, 8000);

});

app.listen(5000, () => {

    console.log("Server running on port 5000");

});