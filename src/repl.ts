/**
 * Interactive REPL — ask follow-up questions after assessment completes.
 */

import * as readline from "readline";
import Anthropic from "@anthropic-ai/sdk";
import { GrcAssessmentResult } from "./schemas/grc-schema";
import { AssessmentConfig } from "./grc-agent";

export async function startRepl(
  result: GrcAssessmentResult,
  config: AssessmentConfig
): Promise<void> {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const model = process.env.CLAUDE_MODEL ?? "claude-sonnet-4-6";

  const systemPrompt = `You are an expert Australian GRC assessor. You have just completed a ${config.framework} assessment.
Here is the assessment result:
${JSON.stringify(result, null, 2).slice(0, 12000)}

Answer follow-up questions about the findings, evidence requirements, remediation priorities, or ISM/Essential Eight guidance.
If asked "json", return the full assessment JSON.`;

  const history: Anthropic.MessageParam[] = [];

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log('\nInteractive mode — type your questions (type "exit" to quit, "json" for full output)');
  console.log("─────────────────────────────────────────────────────\n");

  const ask = (): void => {
    rl.question("grc> ", async (input) => {
      const trimmed = input.trim();

      if (!trimmed || trimmed.toLowerCase() === "exit") {
        console.log("Exiting interactive mode.");
        rl.close();
        return;
      }

      if (trimmed.toLowerCase() === "json") {
        console.log(JSON.stringify(result, null, 2));
        ask();
        return;
      }

      history.push({ role: "user", content: trimmed });

      try {
        const response = await client.messages.create({
          model,
          max_tokens: 2048,
          system: systemPrompt,
          messages: history,
        });

        const reply = response.content
          .filter((b) => b.type === "text")
          .map((b) => (b as Anthropic.TextBlock).text)
          .join("\n");

        console.log(`\nAssistant: ${reply}\n`);
        history.push({ role: "assistant", content: reply });
      } catch (err) {
        console.error("Error:", err);
      }

      ask();
    });
  };

  ask();
}
