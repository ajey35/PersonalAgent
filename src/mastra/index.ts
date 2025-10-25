import { Mastra } from "@mastra/core/mastra";
import { LibSQLStore } from "@mastra/libsql";
import { PersonalAgent, weatherAgent } from "./agents";
import { ConsoleLogger, LogLevel } from "@mastra/core/logger";
import { server } from "./mcp";

const LOG_LEVEL = process.env.LOG_LEVEL as LogLevel || "info";

// Disable Mastra telemetry to avoid warnings
if (typeof globalThis !== 'undefined') {
  globalThis.___MASTRA_TELEMETRY___ = true;
}

export const mastra = new Mastra({
  agents: {
    weatherAgent,
    PersonalAgent
  },
  mcpServers: {
    server
  },
  storage: new LibSQLStore({
    url: ":memory:"
  }),
  logger: new ConsoleLogger({
    level: LOG_LEVEL,
  }),
});
