const express = require("express");
const { roles } = require("../data/roles");

const router = express.Router();

router.get("/", (req, res) => {
  try {
    res.json({ success: true, data: roles });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

module.exports = router;
