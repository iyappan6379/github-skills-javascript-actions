import request from "request-promise";

const options = {
  method: "GET",
  uri: "https://icanhazdadjoke.com/",
  headers: {
    Accept: "application/json",
    "User-Agent": "GitHub Actions",
  },
  json: true,
};

async function getJoke() {
  try {
    const response = await request(options);
    return response.joke;
  } catch (error) {
    throw new Error(`Error: ${error}`);
  }
}

export default getJoke;
