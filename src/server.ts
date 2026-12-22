import express from "express";
import db from "./db";
import router from "./routes";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static("public"));
app.use(router);

async function start(): Promise<void> {
  // Runs every migration that has not run yet, then all the seeds
  const [, migrations] = await db.migrate.latest();
  console.log("New migrations:", migrations);
  await db.seed.run();

  app.listen(port, () => {
    console.log(`Open http://localhost:${port}`);
  });
}

start();
