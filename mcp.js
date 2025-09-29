import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "add-server",
  version: "1.0.0",
});

server.registerTool(
  "add",
  {
    title: "Addition Toll",
    // what the tool is doing
    // context , not too much but it has to be descriptive
    // several sentences, not too long too much
    description: "add two numbers together",
    // what is tool is using it needs a and b
    inputSchema: {
      a: z.number(),
      b: z.number(),
    },
  },
  // what the tool is executing at the end
  async ({ a, b }) => {
    return { content: [{ type: "text", text: String(a + b) }] };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
