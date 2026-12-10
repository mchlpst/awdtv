const express = require("express");
const router = express.Router({ mergeParams: true });
const { getSportlinkData, SPORTLINK_ERROR_MESSAGE } = require("../../../modules/sportlink");
require("dotenv").config();

router.get("/", async (req, res, next) => {
  try {
    const programData = await getSportlinkData("programma", {
      aantaldagen: 200,
    });
    return res.status(200).json(programData);
  } catch (error) {
    console.error("Error fetching data:", error.message);
    return res.status(502).json({ error: SPORTLINK_ERROR_MESSAGE });
  }
});

module.exports = router;
