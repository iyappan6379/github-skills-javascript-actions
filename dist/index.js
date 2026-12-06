// Bundled equivalent of src/main.js and src/joke.js.
// Created in the GitHub web editor in place of running
// `ncc build src/main.js -o dist`, using only Node built-ins
// so the action can run without node_modules.
import https from "node:https";
import { appendFileSync } from "node:fs";

function getJoke() {
  return new Promise((resolve, reject) => {
    const req = https.get(
      "https://icanhazdadjoke.com/",
      {
        headers: {
          Accept: "application/json",
          "User-Agent": "GitHub Actions",
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          try {
            resolve(JSON.parse(data).joke);
          } catch (error) {
            reject(error);
          }
        });
      }
    );
    req.on("error", reject);
  });
}

function setOutput(name, value) {
  const outputFile = process.env.GITHUB_OUTPUT;
  if (outputFile) {
    appendFileSync(outputFile, `${name}=${value}\n`);
  } else {
    console.log(`::set-output name=${name}::${value}`);
  }
}

function setFailed(message) {
  console.error(`::error::${message}`);
  process.exitCode = 1;
}

async function run() {
  try {
    const joke = await getJoke();
    setOutput("joke", joke);
    console.log(joke);
  } catch (error) {
    setFailed(`Action failed with error ${error}`);
  }
}

run();
