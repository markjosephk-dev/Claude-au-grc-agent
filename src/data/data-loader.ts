/**
 * Loads framework reference data from the /data directory.
 */

import * as fs from "fs";
import * as path from "path";

const DATA_DIR = path.resolve(__dirname, "../../data");

const FRAMEWORK_FILES: Record<string, string[]> = {
  "Essential Eight": ["essential-eight.json"],
  ISM: ["ism-controls.json"],
  IRAP: ["ism-controls.json", "irap-methodology.json"],
  SOCI: ["soci-obligations.json"],
  ISO27001: ["iso27001-controls.json", "framework-crosswalk.json"],
  "NIST 800-53": ["framework-crosswalk.json"],
};

export async function loadFrameworkData(
  framework: string
): Promise<Record<string, unknown>> {
  const files = FRAMEWORK_FILES[framework] ?? ["essential-eight.json"];
  const combined: Record<string, unknown> = {};

  for (const file of files) {
    const filePath = path.join(DATA_DIR, file);
    if (fs.existsSync(filePath)) {
      try {
        const raw = fs.readFileSync(filePath, "utf8");
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        Object.assign(combined, parsed);
      } catch (err) {
        console.warn(`Warning: Could not parse ${file}: ${err}`);
      }
    } else {
      console.warn(`Warning: Framework data file not found: ${filePath}`);
    }
  }

  return combined;
}
