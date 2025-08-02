# PromptLayer TypeScript Example

This project demonstrates how to use PromptLayer with OpenAI's GPT-4 model and LangChain for tool-based prompts in TypeScript.

## What's New: LangChain Integration

This project now includes LangChain examples alongside the original PromptLayer implementation, showing how to:

- Use LangChain for structured AI interactions
- Create reusable prompt templates and chains
- Combine LangChain with PromptLayer for tracking
- Build hybrid applications using both approaches

## What was fixed

The original project had several issues that have been resolved:

1. **Outdated OpenAI API usage**: The code was using the deprecated `functions` and `function_call` parameters instead of the newer `tools` and `tool_choice` parameters.

2. **Manual API calls to PromptLayer**: The code was manually making HTTP requests to a non-existent PromptLayer endpoint (`/rest/submit-request`) instead of using the official PromptLayer SDK.

3. **TypeScript type issues**: The message types weren't properly typed for the OpenAI API.

## Current Implementation

The fixed implementation now:

- Uses the official PromptLayer TypeScript SDK
- Properly wraps the OpenAI client with PromptLayer for automatic tracking
- Uses the correct `tools` API format for OpenAI function calling
- Automatically logs all requests to PromptLayer without manual API calls
- Includes proper TypeScript types
- **NEW**: Includes LangChain examples and integration patterns

## Setup

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables in `.env`:

```env
OPENAI_API_KEY=your-openai-api-key
PROMPTLAYER_API_KEY=your-promptlayer-api-key
```

## Running the Project

### Run All Examples (Original + LangChain)

```bash
npm start
```

### Run Only LangChain Examples

```bash
npm run langchain
```

### Run Only Original Example

```bash
npm run original
```

This will:

1. Create a weather-related prompt with tool calling capabilities
2. Send the request to OpenAI's GPT-4 model  
3. Automatically log the request and response to PromptLayer
4. Display the function call output in the console

## LangChain Examples

The project now includes several LangChain examples in `src/langchain-example.ts`:

- **Basic Chat**: Simple LangChain conversation
- **Chain Example**: Using prompt templates and chains
- **Hybrid Approach**: Combining PromptLayer tracking with LangChain processing
- **Tool Integration**: Simulated tool calling with both frameworks

## Key Features

- **Automatic Request Tracking**: All OpenAI requests are automatically logged to PromptLayer
- **Tool Support**: Demonstrates how to use OpenAI's function calling with tools
- **Tagging**: Requests are tagged with `["typescript", "tool_call"]` for organization
- **Type Safety**: Full TypeScript support with proper type checking

## Project Structure

```text
├── src/
│   ├── index.ts              # Main application file (runs both examples)
│   ├── langchain-example.ts  # LangChain integration examples
│   └── run-langchain.ts      # Script to run only LangChain examples
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── .env.example              # Environment variables template
└── README.md                 # This file
```

## Dependencies

- `openai`: Official OpenAI JavaScript/TypeScript library
- `promptlayer`: Official PromptLayer SDK for request tracking
- `dotenv`: Environment variable management
- `tsx`: TypeScript execution runtime
- `typescript`: TypeScript compiler
- **NEW**: `langchain`: LangChain framework for building AI applications
- **NEW**: `@langchain/openai`: LangChain OpenAI integration
- **NEW**: `@langchain/core`: Core LangChain functionality

## How PromptLayer Integration Works

The integration works by wrapping the OpenAI client:

```typescript
import BaseOpenAI from "openai";
import { PromptLayer } from "promptlayer";

const promptlayer = new PromptLayer({
  apiKey: process.env.PROMPTLAYER_API_KEY,
});

// Get the wrapped OpenAI class
const OpenAI: typeof BaseOpenAI = promptlayer.OpenAI;
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

// Now all openai.* calls are automatically tracked
```

This approach ensures that all API calls are intercepted and logged to PromptLayer without any additional code changes.

## LangChain + PromptLayer Integration

The project demonstrates different approaches to combine LangChain with PromptLayer:

### 1. Hybrid Approach (Recommended)
Use PromptLayer's OpenAI wrapper for tracking critical interactions, and LangChain for application logic:

```typescript
// Use PromptLayer's tracked OpenAI for important calls
const trackedResponse = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [...],
  pl_tags: ["important", "tracked"]
});

// Use LangChain for processing and chains
const llm = new ChatOpenAI({...});
const followUp = await llm.invoke([...]);
```

### 2. Pure LangChain
Use LangChain for all interactions when you need advanced features like chains, agents, and memory:

```typescript
const prompt = ChatPromptTemplate.fromTemplate("...");
const chain = prompt.pipe(llm).pipe(new StringOutputParser());
const result = await chain.invoke({...});
```

### 3. Manual Tracking
Combine LangChain with custom PromptLayer logging for full control over what gets tracked.

## When to Use Each Approach

- **PromptLayer Direct**: When you need comprehensive tracking and analytics
- **LangChain**: When you need complex chains, agents, or advanced prompt management  
- **Hybrid**: When you want the best of both worlds - tracking critical calls and using LangChain's advanced features
