import { config } from "dotenv";
import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { PromptLayer } from "promptlayer";
import BaseOpenAI from "openai";

config();

// Initialize PromptLayer
const promptlayer = new PromptLayer({
  apiKey: process.env.PROMPTLAYER_API_KEY,
});

// Get the PromptLayer-wrapped OpenAI class
const OpenAI: typeof BaseOpenAI = promptlayer.OpenAI;

// Create a LangChain ChatOpenAI instance that will use PromptLayer's OpenAI wrapper
// Note: This approach uses LangChain with the regular OpenAI API, and we'll use
// PromptLayer's OpenAI wrapper for tracking when needed
const llm = new ChatOpenAI({
  modelName: "gpt-4",
  openAIApiKey: process.env.OPENAI_API_KEY!,
  temperature: 0.7,
});

// Create a PromptLayer-tracked OpenAI client for direct API calls
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

async function basicLangChainExample() {
  console.log("=== Basic LangChain Chat Example ===");
  
  const messages = [
    new SystemMessage("You are a helpful assistant that explains concepts clearly."),
    new HumanMessage("Explain what LangChain is and how it differs from using OpenAI directly.")
  ];

  try {
    const response = await llm.invoke(messages);
    console.log("Response:", response.content);
    console.log("✅ LangChain call completed!");
  } catch (error) {
    console.error("Error:", error);
  }
}

async function langChainChainExample() {
  console.log("\n=== LangChain Chain Example ===");
  
  // Create a prompt template
  const prompt = ChatPromptTemplate.fromTemplate(
    "You are a {role}. {task}\n\nTopic: {topic}"
  );

  // Create a chain
  const chain = prompt.pipe(llm).pipe(new StringOutputParser());

  try {
    const result = await chain.invoke({
      role: "technical writer",
      task: "Write a brief, clear explanation of the following topic",
      topic: "How LangChain chains work"
    });

    console.log("Chain result:", result);
    console.log("✅ LangChain chain execution completed!");
  } catch (error) {
    console.error("Error:", error);
  }
}

async function hybridPromptLayerExample() {
  console.log("\n=== Hybrid: PromptLayer + LangChain Example ===");
  
  // Use PromptLayer's OpenAI wrapper for automatic tracking
  const trackedCompletion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      { role: "system", content: "You are a helpful assistant." },
      { role: "user", content: "What are the benefits of using LangChain with PromptLayer?" }
    ],
    temperature: 0.7,
    // @ts-ignore - PromptLayer-specific tags
    pl_tags: ["hybrid", "langchain", "promptlayer"]
  });

  console.log("PromptLayer tracked response:", trackedCompletion.choices[0].message.content);
  
  // Now use LangChain to process or continue the conversation
  const followUp = await llm.invoke([
    new SystemMessage("You are a technical assistant. Provide additional insights based on the previous response."),
    new HumanMessage(`Previous AI said: "${trackedCompletion.choices[0].message.content}"\n\nCan you add some specific use cases where this combination would be particularly valuable?`)
  ]);

  console.log("LangChain follow-up:", followUp.content);
  console.log("✅ Hybrid approach completed! First call tracked in PromptLayer.");
}

async function langChainWithToolsExample() {
  console.log("\n=== LangChain with Tools Example ===");
  
  // Simulate a weather function
  function simulateWeatherCall(city: string) {
    const weatherData = {
      "Cairo": "25°C, Sunny",
      "London": "12°C, Cloudy", 
      "Tokyo": "18°C, Rainy",
      "New York": "15°C, Partly Cloudy"
    };
    return weatherData[city as keyof typeof weatherData] || "Weather data not available";
  }

  try {
    // First, use PromptLayer's tracked OpenAI to determine what tool to call
    const toolSelection = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: "You are a helpful assistant. When asked about weather, respond with just the city name that the user is asking about." },
        { role: "user", content: "What's the weather like in Cairo?" }
      ],
      temperature: 0,
      // @ts-ignore - PromptLayer-specific tags
      pl_tags: ["tools", "weather", "city-extraction"]
    });

    const cityName = toolSelection.choices[0].message.content?.trim() || "Cairo";
    console.log("Extracted city:", cityName);
    
    // Simulate getting weather data
    const weatherData = simulateWeatherCall(cityName);
    
    // Use LangChain to create a natural response with the weather data
    const finalResponse = await llm.invoke([
      new SystemMessage("You are a helpful weather assistant. Provide a natural, friendly response about the weather."),
      new HumanMessage(`The weather in ${cityName} is: ${weatherData}. Please provide a natural response about this weather information.`)
    ]);

    console.log("Weather response:", finalResponse.content);
    console.log("✅ Tool-based interaction completed! City extraction tracked in PromptLayer.");
  } catch (error) {
    console.error("Error:", error);
  }
}

async function runLangChainExamples() {
  console.log("🔗 LangChain + PromptLayer Examples\n");
  
  await basicLangChainExample();
  await langChainChainExample();
  await hybridPromptLayerExample();
  await langChainWithToolsExample();
  
  console.log("\n✅ All LangChain examples completed! Some calls tracked in PromptLayer.");
}

// Run examples if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runLangChainExamples().catch(console.error);
}

export { runLangChainExamples };
