const express = require("express");
const router = express.Router({ mergeParams: true });
const axios = require("axios");
const cache = require("../../../modules/cache");
const { CustomError, NotFoundError } = require("../../../modules/error");
require("dotenv").config();

router.get("/", async (req, res, next) => {
  try {
    const response = await axios.get(
      `https://data.sportlink.com/teams?client_id=${process.env.SPORTLINK_ID}&spelsoort=ve`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "*/*",
        },
      }
    );
    let teams = [];
    response.data.forEach((team) => {
      let obj = {
        teamcode: team.teamcode,
        teamnaam: team.teamnaam,
        poule: team.poule,
        spelsoort: team.spelsoort,
      };
      teams.push(obj);
    });

    return res.status(200).json(teams);
  } catch (error) {
    console.error("Error fetching data:", error.message);
    return new Error("Error fetching data");
  }
});

module.exports = router;
