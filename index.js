const express = require("express");
const cors = require("cors");
const rolesRouter = require("./routes/roles");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/roles", rolesRouter);
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = app;
