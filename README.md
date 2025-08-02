# PromptLayer TypeScript Example

This project demonstrates how to use PromptLayer with OpenAI's GPT-4 model for tool-based prompts in TypeScript.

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

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env`:
```
OPENAI_API_KEY=your-openai-api-key
PROMPTLAYER_API_KEY=your-promptlayer-api-key
```

## Running the Project

```bash
npm start
```

This will:
1. Create a weather-related prompt with tool calling capabilities
2. Send the request to OpenAI's GPT-4 model
3. Automatically log the request and response to PromptLayer
4. Display the function call output in the console

## Key Features

- **Automatic Request Tracking**: All OpenAI requests are automatically logged to PromptLayer
- **Tool Support**: Demonstrates how to use OpenAI's function calling with tools
- **Tagging**: Requests are tagged with `["typescript", "tool_call"]` for organization
- **Type Safety**: Full TypeScript support with proper type checking

## Project Structure

```
├── src/
│   └── index.ts          # Main application file
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── .env.example          # Environment variables template
└── README.md            # This file
```

## Dependencies

- `openai`: Official OpenAI JavaScript/TypeScript library
- `promptlayer`: Official PromptLayer SDK for request tracking
- `dotenv`: Environment variable management
- `tsx`: TypeScript execution runtime
- `typescript`: TypeScript compiler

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
