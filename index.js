import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

// 导入工具模块
import { textTools } from "./tools/text.js";
import { colorTools } from "./tools/color.js";

// 创建 MCP Server
const server = new McpServer({
  name: "mcp-tools",
  version: "1.0.0"
});

// 注册工具（不要传第四个参数）
[...textTools, ...colorTools].forEach(tool => {
  server.tool(tool.name, tool.inputSchema, tool.execute);
});

// 启动 MCP
const transport = new StdioServerTransport();
await server.connect(transport);
