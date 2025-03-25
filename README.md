## LangGraph.js with MCP <-> Firecrawl | gotoHuman

AI agent example built with LangGraph's [MCP adapter](https://github.com/langchain-ai/langchainjs-mcp-adapters/tree/main) connecting with [Firecrawl](https://www.firecrawl.dev) for web scraping via [Composio](https://composio.dev/) and using [gotoHuman](https://www.gotohuman.com/) for approvals by subject-matter experts.

### Setup

- Get Firecrawl API key at [firecrawl.dev/app](https://www.firecrawl.dev/app)
- Get URL of your Composio Firecrawl MCP server at [mcp.composio.dev/firecrawl](https://mcp.composio.dev/firecrawl)
  - No proper auth handling in Composio's MCPs yet, so install the MCP server in Cursor first, do a test scrape and pass a restricted demo Firecrawl API key when asked. Now the connection is initialized.
- Get gotoHuman API key and set up review at [app.gotohuman.com](https://app.gotohuman.com/)

#### Environment variables
```
OPENAI_API_KEY = sk-proj-XXX
GOTOHUMAN_API_KEY=XYZ
```
#### Install
```
npm install
```

### Run

```
npm run dev
```