import { mkdirSync, writeFileSync } from "node:fs";

const line = "By winter 2027 rent at $2,900 will squeeze 3 families into our 2-bed flat, and a kid will say, 'My bedroom is the hallway now.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
