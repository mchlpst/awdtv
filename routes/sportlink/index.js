const express = require("express");
const router = express.Router();
require("dotenv").config();

// fijn dat het zo werkt, maar dit is niet handig. Ik wil dat de complete objecten terug krijgen die ik meteen
// kan implementeren in de code. Dus we gaan het herschrijven.

router.use("/get-teams/:sort", require("./route/getTeams"));
router.use("/get-program/:team", require("./route/getTeamProgram"));
router.use("/get-complete-program", require("./route/getAllPrograms"));
router.use("/get-team-result/:team", require("./route/getTeamResult"));
module.exports = router;
