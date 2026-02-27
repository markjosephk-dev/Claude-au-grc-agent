#!/usr/bin/env node
/**
 * AU GRC Agent — CLI entrypoint
 * Supports: assess (default) subcommand
 * Frameworks: Essential Eight, ISM, IRAP, SOCI, ISO27001
 */

import "dotenv/config";
import { Command } from "commander";
import * as path from "path";
import * as fs from "fs";
import { runAssessment } from "./grc-agent";
import { startRepl } from "./repl";

const program = new Command();

program
  .name("au-grc-agent")
  .description("Australian IRAP / Essential Eight GRC assessment agent")
  .version("0.1.0");

program
  .argument("[files...]", "SSP, SRA, policy, or evidence files to assess")
  .option(
    "-f, --framework <framework>",
    'Framework to assess against (e.g. "Essential Eight", "ISM", "IRAP", "SOCI", "ISO27001")',
    "Essential Eight"
  )
  .option(
    "-m, --maturity-target <level>",
    "Target Essential Eight maturity level (0-3)",
    "2"
  )
  .option(
    "-c, --classification <level>",
    "System classification (UNOFFICIAL/OFFICIAL/OFFICIAL:Sensitive/PROTECTED/SECRET)",
    "OFFICIAL:Sensitive"
  )
  .option("-s, --scope <scope>", "Assessment scope description", "demo")
  .option("--sector <sector>", "Critical infrastructure sector (for SOCI)", "")
  .option("--cloud", "Include ASD Cloud Security Guidance assessment", false)
  .option(
    "--crosswalk <framework>",
    "Generate crosswalk to another framework (e.g. ISM, ISO27001, NIST800-53)"
  )
  .option("--generate-irap-package", "Generate full IRAP documentation package", false)
  .option("-i, --interactive", "Enter interactive REPL after assessment", false)
  .option(
    "-o, --output <file>",
    "Save JSON assessment output to file"
  )
  .action(async (files: string[], opts) => {
    if (!process.env.ANTHROPIC_API_KEY) {
      console.error(
        "Error: ANTHROPIC_API_KEY is not set. Copy .env.example to .env and add your key, or run: claude auth login"
      );
      process.exit(1);
    }

    // Resolve file paths
    const resolvedFiles = files.map((f) => {
      const abs = path.resolve(f);
      if (!fs.existsSync(abs)) {
        console.error(`File not found: ${abs}`);
        process.exit(1);
      }
      return abs;
    });

    if (resolvedFiles.length === 0) {
      console.warn(
        "Warning: No input files provided. Running framework-only assessment against an empty system description."
      );
    }

    const config = {
      framework: opts.framework as string,
      maturityTarget: parseInt(opts.maturityTarget, 10),
      classification: opts.classification as string,
      scope: opts.scope as string,
      sector: opts.sector as string,
      cloud: opts.cloud as boolean,
      crosswalk: opts.crosswalk as string | undefined,
      generateIrapPackage: opts.generateIrapPackage as boolean,
      outputFile: opts.output as string | undefined,
      maxTurns: parseInt(process.env.GRC_MAX_TURNS ?? "50", 10),
    };

    console.log("\n┌─────────────────────────────────────────────────────┐");
    console.log("│          Australian GRC Agent — IRAP / E8           │");
    console.log("└─────────────────────────────────────────────────────┘");
    console.log(`  Framework    : ${config.framework}`);
    if (config.framework === "Essential Eight" || config.maturityTarget) {
      console.log(`  Target ML    : ML${config.maturityTarget}`);
    }
    console.log(`  Classification: ${config.classification}`);
    console.log(`  Scope        : ${config.scope}`);
    if (resolvedFiles.length > 0) {
      console.log(`  Artifacts    : ${resolvedFiles.map((f) => path.basename(f)).join(", ")}`);
    }
    console.log("─────────────────────────────────────────────────────\n");

    const result = await runAssessment(resolvedFiles, config);

    if (config.outputFile) {
      const outPath = path.resolve(config.outputFile);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, JSON.stringify(result, null, 2), "utf8");
      console.log(`\n✓ Assessment saved to: ${outPath}`);
    }

    if (opts.interactive) {
      await startRepl(result, config);
    }
  });

program.parseAsync(process.argv).catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
