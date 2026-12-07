const express = require("express");
const router = express.Router({ mergeParams: true });
const axios = require("axios");
const cache = require("../../../modules/cache");
const { CustomError, NotFoundError } = require("../../../modules/error");
require("dotenv").config();

router.get("/", async (req, res, next) => {
  try {
    const response = await axios.get(
      `https://data.sportlink.com/programma?client_id=${process.env.SPORTLINK_ID}&aantaldagen=200`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "*/*",
        },
      }
    );
    return res.status(200).json(response.data);
  } catch (error) {
    console.error("Error fetching data:", error.message);
    return new Error("Error fetching data");
  }
});

module.exports = router;
