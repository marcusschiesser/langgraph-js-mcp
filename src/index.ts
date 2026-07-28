import { shutdownAgentPondTracing } from './instrumentation.js';
import { MultiServerMCPClient } from '@langchain/mcp-adapters';
import { ChatOpenAI } from '@langchain/openai';
import { createReactAgent } from '@langchain/langgraph/prebuilt';
import * as dotenv from 'dotenv'
dotenv.config()

// Load from default location (./mcp.json)
const client = MultiServerMCPClient.fromConfigFile("./mcp.json");
await client.initializeConnections();
const tools = client.getTools();

// Create an OpenAI model
const model = new ChatOpenAI({
  modelName: 'gpt-4o',
  temperature: 0,
});

// Create the React agent
const agent = createReactAgent({
  llm: model,
  tools,
});

const url = 'https://changelog.langchain.com/announcements/trace-with-the-openai-agents-sdk'

const prompt = `
Do some research for my newsletter:

- Scrape the following URL as markdown (timeout: 10000ms): ${url}
- Summarize it
- Create a short snippet for my newsletter
- Let me review it in gotoHuman
`

try {
  // Run the agent
  const agentResponse = await agent.invoke({
    messages: [{ role: 'user', content: prompt }],
  });
  console.log(agentResponse);
} finally {
  await client.close();
  await shutdownAgentPondTracing();
}
