import { MCPServer } from "@mastra/mcp"
import { 
  emailTool, 
  prioritizedEmailTool,
  unsubscribeTool,
  getDraftsTool,
  createDraftTool,
  sendMessageTool
} from "../tools";
import { PersonalAgent } from "../agents";

export const server = new MCPServer({
  name: "Gmail Management Server",
  version: "1.0.0",
  tools: { 
    
    // Email management tools
    emailTool,
    prioritizedEmailTool,
    unsubscribeTool,
    getDraftsTool,
    createDraftTool,
    sendMessageTool
  },
  agents: { 
    PersonalAgent 
  },
  // workflows: {
  // dataProcessingWorkflow, // this workflow will become tool "run_dataProcessingWorkflow"
  // }
});
