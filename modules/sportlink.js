const axios = require("axios");

const SPORTLINK_ERROR_MESSAGE = "Failed to fetch Sportlink data";

const client = axios.create({
  baseURL: "https://data.sportlink.com",
  headers: {
    "Content-Type": "application/json",
    Accept: "*/*",
  },
});

const getSportlinkData = async (endpoint, params = {}) => {
  const response = await client.get(endpoint, {
    params: {
      client_id: process.env.SPORTLINK_ID,
      ...params,
    },
  });

  return response.data;
};

module.exports = {
  getSportlinkData,
  SPORTLINK_ERROR_MESSAGE,
};
