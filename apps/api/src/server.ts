import dotenv from "dotenv";
import { createApp } from "./app";

dotenv.config({ path: "../../.env" });

const app = createApp();

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});