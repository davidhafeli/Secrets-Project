import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

// Serve static files (CSS, images)
app.use(express.static("public"));

// Home route
app.get("/", async (req, res) => {
  try {
    const result = await axios.get("https://secrets-api.appbrewery.com/random");

    res.render("index.ejs", {
      secret: result.data.secret,
      user: result.data.username
    });

  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).send("Server error, please try again later.");
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
