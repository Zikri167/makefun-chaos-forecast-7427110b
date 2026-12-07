import { mkdirSync, writeFileSync } from "node:fs";

const forecast =
  "At the pharmacy counter, Mom splits my $61.37 asthma inhaler into 4 app payments; each puff, I ask, 'Is this breath paid for?'";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", forecast + "\n", "utf8");
