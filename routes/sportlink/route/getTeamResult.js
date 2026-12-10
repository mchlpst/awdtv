const express = require("express");
const router = express.Router({ mergeParams: true });
const { getSportlinkData, SPORTLINK_ERROR_MESSAGE } = require("../../../modules/sportlink");
require("dotenv").config();

router.get("/", async (req, res, next) => {
  const { team } = req.params;
  try {
    const resultsData = await getSportlinkData("uitslagen", {
      teamcode: team,
      weekoffset: -30,
      aantaldagen: 200,
    });
    console.log("Sportlink-resultaat:", resultsData[0]);
    console.log("Beschikbare velden:", Object.keys(resultsData[0] ?? {}));

    let results = [];
    resultsData.forEach((game) => {
      let obj = {
        westrijddatum: game.wedstrijddatum,
        thuisteam: game.thuisteam,
        thuisteamlogo: game.thuisteamlogo,
        uitteam: game.uitteam,
        uitteamlogo: game.uitteamlogo,
        uitslag: game.uitslag,
        "uitslag-regulier": game["uitslag-regulier"],
        "uitslag-nv": game["uitslag-nv"],
        "uitslag-s": game["uitslag-s"],
      };
      results.push(obj);
    });
    return res.status(200).json(results);
  } catch (error) {
    console.error("Error fetching data:", error.message);
    return res.status(502).json({ error: SPORTLINK_ERROR_MESSAGE });
  }
});

module.exports = router;
