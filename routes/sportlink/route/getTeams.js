const express = require("express");
const router = express.Router({ mergeParams: true });
const { getSportlinkData, SPORTLINK_ERROR_MESSAGE } = require("../../../modules/sportlink");
require("dotenv").config();

router.get("/", async (req, res, next) => {
  const { sort } = req.params;
  try {
    const teamsData = await getSportlinkData("teams", { spelsoort: sort });
    let teams = [];
    teamsData.forEach((team) => {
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
    return res.status(502).json({ error: SPORTLINK_ERROR_MESSAGE });
  }
});

module.exports = router;
