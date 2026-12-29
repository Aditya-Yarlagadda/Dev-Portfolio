import express from "express";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

app.use(express.static(join(__dirname, "public")));
app.use(express.static(join(__dirname, "public", "pages"), {extensions: ["html"]}))
app.use(express.static(join(__dirname, "public", "games")))

app.listen(port, () => {
	console.log(`Server running at Port ${port}.`);
});
