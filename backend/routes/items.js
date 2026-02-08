const router = require("express").Router();
const Item = require("../models/Item");

router.post("/", async (req, res) => {
  res.json(await new Item(req.body).save());
});

router.get("/", async (req, res) => {
  const items = await Item.find(); // ❗ NO limit()
  res.send(items);
});

module.exports = router;
