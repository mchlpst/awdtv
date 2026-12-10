const {
  getSportlinkData,
  SPORTLINK_ERROR_MESSAGE,
} = require("../modules/sportlink");
require("dotenv").config();

async function getSportLinkVolenteer(volenteerId) {
  try {
    const data = await getSportlinkData("vrijwilligers", {
      vrijwilligerstaakcode: volenteerId,
      aantaldagen: 200,
    });
    console.log(data)
    return data;
  } catch (error) {
    console.error("Error fetching data:", error.message);
    throw new Error(SPORTLINK_ERROR_MESSAGE, { cause: error });
  }
}

exports.getSportLinkVolenteer = getSportLinkVolenteer;
