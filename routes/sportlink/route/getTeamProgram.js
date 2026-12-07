const express = require("express");
const router = express.Router({ mergeParams: true });
const axios = require("axios");
const cache = require("../../../modules/cache");
const { CustomError, NotFoundError } = require("../../../modules/error");
require("dotenv").config();

router.get("/", async (req, res, next) => {
  const { team } = req.params;
  try {
    const response = await axios.get(
      `https://data.sportlink.com/programma?client_id=${process.env.SPORTLINK_ID}&teamcode=${team}&aantaldagen=200`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "*/*",
        },
      }
    );
    let program = [];
    response.data.forEach((game) => {
      let obj = {
        wedstrijddatum: game.wedstrijddatum,
        thuisteam: game.thuisteam,
        thuisteamlogo: game.thuisteamlogo,
        uitteam: game.uitteam,
        uitteamlogo: game.uitteamlogo,
        aanvangstijd: game.aanvangstijd,
        status: game.status,
      };
      program.push(obj);
    });
    return res.status(200).json(program);
  } catch (error) {
    console.error("Error fetching data:", error.message);
    return new Error("Error fetching data");
  }
});

module.exports = router;
