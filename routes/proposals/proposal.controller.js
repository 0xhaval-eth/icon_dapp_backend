const { Router } = require("express");

const router = Router();

router.get("/proposals/hi", (req, res) => {
  res.send("proposal hi");
});

module.exports = router;
