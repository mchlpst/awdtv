const express = require("express");
const router = express.Router({ mergeParams: true });
const { getSportlinkData, SPORTLINK_ERROR_MESSAGE } = require("../../../modules/sportlink");
require("dotenv").config();

router.get("/", async (req, res, next) => {
  const { team } = req.params;
  try {
    const programData = await getSportlinkData("programma", {
      teamcode: team,
      aantaldagen: 200,
    });
    let program = [];
    programData.forEach((game) => {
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
    return res.status(502).json({ error: SPORTLINK_ERROR_MESSAGE });
  }
});

module.exports = router;
