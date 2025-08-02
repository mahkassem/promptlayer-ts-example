#!/usr/bin/env node

// This script runs only the LangChain examples
import { runLangChainExamples } from "./langchain-example.js";

runLangChainExamples().catch(console.error);
