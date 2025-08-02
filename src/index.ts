import { config } from "dotenv";
import BaseOpenAI from "openai";
import { PromptLayer } from "promptlayer";
import { runLangChainExamples } from "./langchain-example.js";

config();

// Initialize PromptLayer with your API key
const promptlayer = new PromptLayer({
  apiKey: process.env.PROMPTLAYER_API_KEY,
});

// Get OpenAI class from PromptLayer (this automatically tracks requests)
const OpenAI: typeof BaseOpenAI = promptlayer.OpenAI;
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

async function runToolBasedPrompt() {
  const messages = [
    { role: "system" as const, content: "You are a helpful assistant." },
    { role: "user" as const, content: "What is the weather in Cairo?" },
  ];

  const tools = [
    {
      type: "function" as const,
      function: {
        name: "get_weather",
        description: "Get weather for a city",
        parameters: {
          type: "object",
          properties: {
            city: { type: "string", description: "City name" },
          },
          required: ["city"],
        },
      },
    },
  ];

  // PromptLayer automatically tracks this request
  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages,
    tools,
    tool_choice: "auto",
    // @ts-ignore - PromptLayer-specific tags
    pl_tags: ["typescript", "tool_call"],
  });

  const result = completion.choices[0].message;

  console.log("Request automatically logged to PromptLayer!");
  console.log("Function call output:", result);
}

async function main() {
  console.log("🤖 PromptLayer TypeScript Examples\n");
  
  console.log("1. Running original OpenAI + PromptLayer example:");
  await runToolBasedPrompt();
  
  console.log("\n" + "=".repeat(50) + "\n");
  
  console.log("2. Running LangChain + PromptLayer examples:");
  await runLangChainExamples();
}

main().catch(console.error);