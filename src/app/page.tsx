"use client";

import { CopilotKitCSSProperties, CopilotSidebar } from "@copilotkit/react-ui";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCoAgent, useCopilotAction } from "@copilotkit/react-core";
import { 
  Mail, 
  FileText, 
  Edit3, 
  Search, 
  BarChart3, 
  RefreshCw, 
  Send, 
  Save, 
  Moon, 
  Sun, 
  Menu,
  X,
  Plus,
  Sparkles,
  Star,
  XCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { AgentState as AgentStateSchema } from "@/mastra/agents";
import {z} from "zod";

type AgentState = z.infer<typeof AgentStateSchema>;

// Gmail interfaces
interface Email {
  id: string;
  subject: string;
  from: string;
  snippet: string;
  priority?: number;
  reasoning?: string;
  received?: string;
}

export default function CopilotKitPage() {
  const [themeColor, setThemeColor] = useState("#2563eb");
  const [isDarkMode, setIsDarkMode] = useState(false);

    const { state, setState } = useCoAgent<AgentState>({
    name: "PersonalAgent",
    initialState: {
      proverbs: [
        "CopilotKit may be new, but its the best thing since sliced bread.",
      ],
    },
  })

  // Check for dark mode preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useCopilotAction({
    name: "setThemeColor",
    parameters: [{
      name: "themeColor",
      description: "The theme color to set. Make sure to pick nice colors.",
      required: true,
    }],
    handler({ themeColor }) {
      setThemeColor(themeColor);
    },
  });

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen transition-all duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800' 
          : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50'
      }`}
      style={{ "--copilot-kit-primary-color": themeColor } as CopilotKitCSSProperties}
    >

      <div>mnbnh jnvmsb{state.proverbs}</div>

      <GmailInterface themeColor={themeColor} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <CopilotSidebar
        clickOutsideToClose={true}
        defaultOpen={false}
        labels={{
          title: "Gmail Assistant",
          initial: "👋 Hi! I'm your Gmail assistant. I can help you with:\n\n- **Email Management**: Check unread emails, sort by priority\n- **Draft Management**: View, create, and send drafts\n- **Unsubscribe**: Easily unsubscribe from newsletters\n- **Compose**: Create and send new emails\n\nTry saying:\n- \"Show me my important emails\"\n- \"Create a new draft\"\n- \"Unsubscribe from newsletter@example.com\"\n- \"Send an email to...\""
        }}
      />
    </motion.main>
  );
}

function GmailInterface({ themeColor, isDarkMode, setIsDarkMode }: { 
  themeColor: string; 
  isDarkMode: boolean; 
  setIsDarkMode: (value: boolean) => void;
}) {
  const [activeTab, setActiveTab] = useState<'inbox' | 'drafts' | 'compose'>('inbox');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Email-related actions (must match tool IDs exported by the MCP)
  const [prioritizedEmails, setPrioritizedEmails] = useState<Email[]>([]);
  
  useCopilotAction({
    name: "fetchPrioritizedEmails", // tool id in src/mastra/tools/index.ts
    description: "Get and display prioritized unread emails",
    available: "frontend",
    parameters: [
      { name: "maxResults", type: "number", required: false },
    ],
    render: ({ status, result }) => {
      setIsLoading(status !== 'complete');
      
      if (status === 'complete' && result?.emails) {
        setPrioritizedEmails(result.emails);
      }

      return (
        <EmailList 
          emails={prioritizedEmails} 
          loading={status !== 'complete'}
          themeColor={themeColor}
          isDarkMode={isDarkMode}
        />
      );
    },
  });

  const [drafts, setDrafts] = useState<Email[]>([]);

  useCopilotAction({
    name: "getDrafts", // tool id in src/mastra/tools/index.ts
    description: "Get and display draft emails",
    available: "frontend",
    parameters: [
      { name: "maxResults", type: "number", required: false },
    ],
    render: ({ status, result }) => {
      setIsLoading(status !== 'complete');
      console.log("Drafts->",result);
      console.log("status",status);
      
      if (status === 'complete') {
        setDrafts(Array.isArray(result) ? result : (result?.drafts || []));
      }

      return (
        <DraftsList 
          drafts={drafts}
          loading={status !== 'complete'}
          themeColor={themeColor}
          isDarkMode={isDarkMode}
        />
      );
    },
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen w-full flex flex-col lg:flex-row relative"
    >
      {/* Mobile Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="lg:hidden flex items-center justify-between p-4 border-b backdrop-blur-md bg-white/98 dark:bg-slate-900/98 sticky top-0 z-50 shadow-sm"
      >
        <div className="flex items-center space-x-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg"
            style={{ backgroundColor: themeColor }}
          >
            G
          </motion.div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">Gmail Assistant</h1>
            <p className="text-xs text-slate-700 dark:text-slate-300">AI-Powered</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </motion.div>

      {/* Sidebar Navigation */}
      <motion.div 
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`${
          sidebarOpen ? 'block' : 'hidden'
        } lg:block w-full lg:w-72 p-4 lg:p-6 border-r transition-all duration-500 ${
          isDarkMode 
            ? 'bg-slate-900/98 border-slate-800 backdrop-blur-xl' 
            : 'bg-white/98 border-slate-200 backdrop-blur-xl'
        }`}
      >
        <div className="space-y-8">
          {/* Logo/Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center space-x-4"
          >
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-xl"
              style={{ backgroundColor: themeColor }}
            >
              G
            </motion.div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Gmail Assistant</h1>
              <p className="text-sm text-slate-700 dark:text-slate-300">AI-Powered Email Management</p>
            </div>
          </motion.div>

          {/* Navigation */}
          <nav className="space-y-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                variant={activeTab === 'inbox' ? 'default' : 'ghost'}
                className={`w-full justify-start h-12 ${
                  activeTab === 'inbox' 
                    ? 'text-white' 
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                onClick={() => setActiveTab('inbox')}
                style={{ backgroundColor: activeTab === 'inbox' ? themeColor : undefined }}
              >
                <Mail className="mr-3 h-5 w-5" />
                <span className="flex-1 text-left font-medium">Inbox</span>
                <Badge variant="secondary" className="ml-2">12</Badge>
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                variant={activeTab === 'drafts' ? 'default' : 'ghost'}
                className={`w-full justify-start h-12 ${
                  activeTab === 'drafts' 
                    ? 'text-white' 
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                onClick={() => setActiveTab('drafts')}
                style={{ backgroundColor: activeTab === 'drafts' ? themeColor : undefined }}
              >
                <FileText className="mr-3 h-5 w-5" />
                <span className="flex-1 text-left font-medium">Drafts</span>
                <Badge variant="secondary" className="ml-2">3</Badge>
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                variant={activeTab === 'compose' ? 'default' : 'ghost'}
                className={`w-full justify-start h-12 ${
                  activeTab === 'compose' 
                    ? 'text-white' 
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                onClick={() => setActiveTab('compose')}
                style={{ backgroundColor: activeTab === 'compose' ? themeColor : undefined }}
              >
                <Edit3 className="mr-3 h-5 w-5" />
                <span className="flex-1 text-left font-medium">Compose</span>
              </Button>
            </motion.div>
          </nav>

          {/* Quick Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-3"
          >
            <Card className={`p-4 transition-colors ${isDarkMode ? 'bg-slate-900/98 border-slate-800' : 'bg-white/98 border-slate-200'}`}>
              <CardHeader className="p-0 pb-3">
                <CardTitle className="text-sm font-semibold text-center text-slate-700 dark:text-slate-200">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="p-0 space-y-2">
                <Button variant="ghost" className="w-full justify-start h-10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800">
                  <RefreshCw className="mr-3 h-4 w-4" />
                  <span className="text-sm font-medium">Smart Reply</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start h-10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Search className="mr-3 h-4 w-4" />
                  <span className="text-sm font-medium">Search Emails</span>
                </Button>
                <Button variant="ghost" className="w-full justify-start h-10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800">
                  <BarChart3 className="mr-3 h-4 w-4" />
                  <span className="text-sm font-medium">Analytics</span>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex-1 flex flex-col min-h-screen"
      >
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`p-4 lg:p-6 border-b backdrop-blur-md transition-all duration-500 ${
            isDarkMode 
              ? 'bg-slate-900/95 border-slate-700' 
              : 'bg-white/95 border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <motion.h2 
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-3xl font-bold capitalize text-slate-900 dark:text-white"
              >
                {activeTab}
              </motion.h2>
              <motion.p 
                key={`${activeTab}-desc`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}  
                className="text-slate-300 dark:text-slate-100 mt-1"
              >
                {activeTab === 'inbox' && 'Manage your important emails with AI'}
                {activeTab === 'drafts' && 'Review and edit your drafts'}
                {activeTab === 'compose' && 'Create and send professional emails'}
              </motion.p>
            </div>
            <div className="flex items-center space-x-4">
              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center space-x-3 text-sm text-muted-foreground"
                >
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
                  />
                  <span>Processing...</span>
                </motion.div>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Content Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex-1 p-4 lg:p-6 overflow-auto pb-20 lg:pb-6"
        >
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'inbox' && (
                <motion.div
                  key="inbox"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <InboxView themeColor={themeColor} isDarkMode={isDarkMode} />
                </motion.div>
              )}
              {activeTab === 'drafts' && (
                <motion.div
                  key="drafts"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <DraftsView themeColor={themeColor} isDarkMode={isDarkMode} />
                </motion.div>
              )}
              {activeTab === 'compose' && (
                <motion.div
                  key="compose"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ComposeView themeColor={themeColor} isDarkMode={isDarkMode} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Mobile Bottom Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className={`lg:hidden fixed bottom-0 left-0 right-0 border-t backdrop-blur-md p-3 shadow-lg ${
            isDarkMode 
              ? 'bg-slate-900/98 border-slate-700' 
              : 'bg-white/98 border-slate-200'
          }`}
        >
          <div className="flex justify-around max-w-md mx-auto">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1"
            >
              <Button
                variant={activeTab === 'inbox' ? 'default' : 'ghost'}
                className={`w-full flex flex-col items-center space-y-1 p-3 h-auto ${
                  activeTab === 'inbox' 
                    ? 'text-white' 
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                onClick={() => setActiveTab('inbox')}
                style={{ backgroundColor: activeTab === 'inbox' ? themeColor : undefined }}
              >
                <Mail className="h-5 w-5" />
                <span className="text-xs font-semibold">Inbox</span>
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1"
            >
              <Button
                variant={activeTab === 'drafts' ? 'default' : 'ghost'}
                className={`w-full flex flex-col items-center space-y-1 p-3 h-auto ${
                  activeTab === 'drafts' 
                    ? 'text-white' 
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                onClick={() => setActiveTab('drafts')}
                style={{ backgroundColor: activeTab === 'drafts' ? themeColor : undefined }}
              >
                <FileText className="h-5 w-5" />
                <span className="text-xs font-semibold">Drafts</span>
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1"
            >
              <Button
                variant={activeTab === 'compose' ? 'default' : 'ghost'}
                className={`w-full flex flex-col items-center space-y-1 p-3 h-auto ${
                  activeTab === 'compose' 
                    ? 'text-white' 
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                onClick={() => setActiveTab('compose')}
                style={{ backgroundColor: activeTab === 'compose' ? themeColor : undefined }}
              >
                <Edit3 className="h-5 w-5" />
                <span className="text-xs font-semibold">Compose</span>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}


function InboxView({ themeColor }: { themeColor: string; isDarkMode: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Welcome Section */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-900 border-blue-200 dark:border-slate-700">
          <div className="flex items-center space-x-6">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl shadow-2xl"
              style={{ backgroundColor: themeColor }}
            >
              <Mail className="h-8 w-8" />
            </motion.div>
            <div className="flex-1">
              <CardTitle className="text-2xl mb-2 text-slate-900 dark:text-white">
                Smart Inbox
              </CardTitle>
              <CardDescription className="text-lg">
                AI-powered email prioritization helps you focus on what matters most
              </CardDescription>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Action Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-4"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            size="lg"
            className="flex items-center space-x-3"
            style={{ backgroundColor: themeColor }}
          >
            <RefreshCw className="h-5 w-5" />
            <span>Refresh Inbox</span>
          </Button>
        </motion.div>
        
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button variant="outline" size="lg" className="flex items-center space-x-3">
            <RefreshCw className="h-5 w-5" />
            <span>Quick Actions</span>
          </Button>
        </motion.div>
        
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button variant="outline" size="lg" className="flex items-center space-x-3">
            <Search className="h-5 w-5" />
            <span>Search</span>
          </Button>
        </motion.div>
      </motion.div>

      {/* Email List Container */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="space-y-6"
      >
        {/* Emails will be rendered here by prioritizedEmailTool */}
      </motion.div>
    </motion.div>
  );
}

function DraftsView({ themeColor, isDarkMode }: { themeColor: string; isDarkMode: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Welcome Section */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <Card className={`p-8 transition-colors rounded-lg ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200'}`}>
          <div className="flex items-center space-x-6">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl shadow-2xl"
              style={{ backgroundColor: themeColor }}
            >
              <FileText className="h-8 w-8" />
            </motion.div>
            <div className="flex-1">
              <CardTitle className="text-2xl mb-2 text-slate-900 dark:text-white">
                Draft Management
              </CardTitle>
              <CardDescription className="text-lg">
                Review, edit, and send your draft emails with AI assistance
              </CardDescription>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Action Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-4"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            size="lg"
            className="flex items-center space-x-3"
            style={{ backgroundColor: themeColor }}
          >
            <RefreshCw className="h-5 w-5" />
            <span>Refresh Drafts</span>
          </Button>
        </motion.div>
        
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button variant="outline" size="lg" className="flex items-center space-x-3">
            <Plus className="h-5 w-5" />
            <span>New Draft</span>
          </Button>
        </motion.div>
        
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button variant="outline" size="lg" className="flex items-center space-x-3">
            <BarChart3 className="h-5 w-5" />
            <span>Analytics</span>
          </Button>
        </motion.div>
      </motion.div>

      {/* Drafts List Container */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="space-y-6"
      >
        <DraftsList 
          drafts={[
            {
              id: "draft1",
              subject: "Project Update - Q4 2025",
              from: "you@company.com",
              snippet: "Here's the quarterly update for our ongoing projects...",
              received: new Date().toISOString()
            },
            {
              id: "draft2",
              subject: "Team Meeting - Agenda",
              from: "you@company.com",
              snippet: "Agenda items for next week's team sync...",
              received: new Date().toISOString()
            }
          ]}
          loading={false}
          themeColor={themeColor}
          isDarkMode = {isDarkMode}
        />
      </motion.div>
    </motion.div>
  );
}

function ComposeView({ themeColor, isDarkMode }: { themeColor: string; isDarkMode: boolean }) {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [savingDraft, setSavingDraft] = useState(false);
  const [sending, setSending] = useState(false);

  useCopilotAction({
    name: "createDraft",
    available: "frontend",
    render: ({ status }) => {
      if (status === "complete") setSavingDraft(false);
      return (
        <div style={{ display: 'none' }} />
      );
    },
  });

  useCopilotAction({
    name: "sendMessage",
    available: "frontend",
    render: ({ status }) => {
      if (status === "complete") setSending(false);
      return (
        <div style={{ display: 'none' }} />
      );
    },
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Welcome Section */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
  <Card className={`p-8 transition-colors rounded-lg ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="flex items-center space-x-6">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl shadow-2xl"
              style={{ backgroundColor: themeColor }}
            > 
              <Edit3 className="h-8 w-8" />
            </motion.div>
            <div className="flex-1">
              <CardTitle className="text-2xl mb-2 text-slate-900 dark:text-white">
                Compose Email
              </CardTitle>
              <CardDescription className="text-lg">
                Create and send professional emails with AI assistance
              </CardDescription>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Email Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.01 }}
      >
        <Card className="p-8">
          <div className="space-y-6">
              {/* To Field */}
            <div className="space-y-3">
              <label className={`block text-sm font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>To</label>
              <Input
                type="email"
                placeholder="recipient@example.com"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className={`w-full rounded-md ${isDarkMode ? 'bg-slate-800/60 text-white placeholder:text-slate-400 border-slate-700' : 'bg-white text-slate-900 placeholder:text-slate-500 border-slate-200'}`}
              />
            </div>

            {/* Subject Field */}
            <div className="space-y-3">
              <label className={`block text-sm font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>Subject</label>
              <Input
                type="text"
                placeholder="Email subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={`w-full rounded-md ${isDarkMode ? 'bg-slate-800/60 text-white placeholder:text-slate-400 border-slate-700' : 'bg-white text-slate-900 placeholder:text-slate-500 border-slate-200'}`}
              />
            </div>

            {/* Message Field */}
            <div className="space-y-3">
              <label className={`block text-sm font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>Message</label>
              <Textarea
                placeholder="Type your message here..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={10}
                className={`w-full resize-none rounded-md ${isDarkMode ? 'bg-white/5 text-white placeholder:text-slate-400 border-slate-700' : 'bg-white text-slate-900 placeholder:text-slate-500 border-slate-200'}`}
              />
            </div>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-6"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => setSavingDraft(true)}
                  disabled={savingDraft}
                  variant="outline"
                  size="lg"
                  className={`flex-1 sm:flex-none flex items-center justify-center space-x-3 hover:bg-slate-100 dark:hover:bg-slate-800 ${isDarkMode ? 'border-white/20 text-white' : ''}`}
                  style={!isDarkMode ? { borderColor: themeColor, color: themeColor } : undefined}
                >
                  {savingDraft ? (
                    <>
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
                      />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-5 w-5" />
                      <span>Save Draft</span>
                    </>
                  )}
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => setSending(true)}
                  disabled={sending || !to || !subject || !body}
                  size="lg"
                  className={`flex-1 sm:flex-none flex items-center justify-center space-x-3 text-white disabled:opacity-60 disabled:cursor-not-allowed`}
                  style={{ backgroundColor: themeColor }}
                >
                  {sending ? (
                    <>
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      <span>Send Email</span>
                    </>
                  )}
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}



export function EmailList({
  emails,
  loading,
  themeColor,
  isDarkMode,
}: {
  emails: Email[];
  loading: boolean;
  themeColor: string;
  isDarkMode: boolean;
}) {
  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className={`animate-pulse p-6 rounded-3xl border backdrop-blur-xl shadow-inner ${
              isDarkMode
                ? "bg-slate-800/40 border-slate-700"
                : "bg-white/40 border-slate-200"
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="h-5 w-1/2 bg-slate-300 dark:bg-slate-600 rounded mb-3"></div>
            <div className="h-3 w-1/3 bg-slate-300 dark:bg-slate-600 rounded"></div>
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {emails.map((email, index) => (
        <motion.div
          key={email.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, type: "spring", stiffness: 120 }}
        >
          <Card
            className={`group border-none shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden rounded-3xl ${
              isDarkMode
                ? "bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-slate-900/60"
                : "bg-gradient-to-br from-white via-slate-50/70 to-white"
            }`}
          >
            <CardContent className="p-6 flex flex-col lg:flex-row lg:justify-between gap-6">
              <div className="flex flex-col gap-4 min-w-0 flex-1">
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-lg font-semibold shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${themeColor}, ${themeColor}90)`,
                    }}
                  >
                    {email.from.charAt(0).toUpperCase()}
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-xl truncate mb-1 flex items-center gap-2">
                      {email.subject}
                      {email.priority && (
                        <Star
                          className="w-4 h-4 text-yellow-500 animate-pulse"
                          fill="currentColor"
                        />
                      )}
                    </h3>
                    <p className="text-muted-foreground font-medium">
                      {email.from}
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground line-clamp-2 text-lg leading-relaxed">
                  {email.snippet}
                </p>

                {email.reasoning && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className={`p-4 rounded-2xl border backdrop-blur-md flex items-start gap-3 ${
                      isDarkMode
                        ? "bg-slate-800/70 border-slate-700"
                        : "bg-slate-50/80 border-slate-200"
                    }`}
                  >
                    <Sparkles
                      className="w-5 h-5 text-blue-500 shrink-0 mt-1"
                      strokeWidth={1.8}
                    />
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-blue-600 dark:text-blue-400">
                        AI Insight:
                      </span>{" "}
                      {email.reasoning}
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="flex flex-col items-start sm:items-end justify-between gap-3">
                {email.priority && (
                  <Badge
                    variant="secondary"
                    className="text-white font-semibold px-4 py-1.5 text-sm rounded-xl shadow-md"
                    style={{
                      background: `linear-gradient(90deg, ${themeColor}, ${themeColor}AA)`,
                    }}
                  >
                    🔥 Priority {Math.round(email.priority)}
                  </Badge>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-xl hover:bg-red-50 dark:hover:bg-red-900/30 text-red-500 dark:text-red-400 transition-all duration-300"
                  onClick={() => {
                    // TODO: handle unsubscribe
                  }}
                >
                  <XCircle className="w-4 h-4 mr-1" />
                  Unsubscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}

      {emails.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`text-center py-16 rounded-3xl border backdrop-blur-md ${
            isDarkMode
              ? "bg-slate-900/70 border-slate-700"
              : "bg-white/80 border-slate-200"
          }`}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="text-7xl mb-6"
          >
            <Mail className="inline w-16 h-16 text-blue-500" />
          </motion.div>
          <h3 className="text-2xl font-bold mb-2">Inbox Zero 🎉</h3>
          <p className="text-muted-foreground text-lg">
            You’re all caught up! Enjoy the silence.
          </p>
        </motion.div>
      )}
    </div>
  );
}


function DraftsList({ 
  drafts, 
  loading,
  themeColor,
  isDarkMode
}: { 
  drafts: Email[];
  loading: boolean;
  themeColor: string;
  isDarkMode: boolean;
}) {
  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className={`animate-pulse p-6 rounded-3xl border backdrop-blur-sm ${
            isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white/50 border-slate-200'
          }`}>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-slate-300 dark:bg-slate-600 rounded-2xl"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-slate-300 dark:bg-slate-600 rounded w-3/4"></div>
                  <div className="h-3 bg-slate-300 dark:bg-slate-600 rounded w-1/2"></div>
                </div>
              </div>
              <div className="h-3 bg-slate-300 dark:bg-slate-600 rounded w-full"></div>
              <div className="h-3 bg-slate-300 dark:bg-slate-600 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {drafts.map((draft, index) => (
        <div 
          key={draft.id}
          className={`p-6 rounded-3xl border backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:scale-105 animate-fade-in ${
            isDarkMode 
              ? 'bg-slate-800/60 border-slate-700 hover:border-slate-600' 
              : 'bg-white/90 border-slate-200/50 hover:border-slate-300'
          }`}
          style={{ animationDelay: `${index * 150}ms` }}
        >
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-start space-x-4">
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-lg font-bold flex-shrink-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
                  style={{ backgroundColor: themeColor }}
                >
                  📝
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-xl truncate mb-2">
                    {draft.subject || 'No Subject'}
                  </h3>
                  <p className="text-muted-foreground font-medium">
                    {draft.from || 'No recipient'}
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground mt-4 line-clamp-2 text-lg">{draft.snippet}</p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <button
                className="px-6 py-3 rounded-2xl text-white text-sm font-bold transition-all duration-300 hover:shadow-xl hover:scale-105 group"
                style={{ backgroundColor: themeColor }}
              >
                <span className="group-hover:scale-110 transition-transform duration-300">✏</span>
                <span className="ml-2">Edit Draft</span>
              </button>
              <button
                className="px-6 py-3 rounded-2xl border text-sm font-bold transition-all duration-300 hover:shadow-xl hover:scale-105 group"
                style={{ 
                  borderColor: themeColor,
                  color: themeColor
                }}
              >
                <span className="group-hover:scale-110 transition-transform duration-300">📤</span>
                <span className="ml-2">Send Now</span>
              </button>
            </div>
          </div>
        </div>
      ))}
      {drafts.length === 0 && (
        <div className={`text-center py-16 rounded-3xl border backdrop-blur-sm ${
          isDarkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-white/90 border-slate-200/50'
        }`}>
          <div className="text-8xl mb-6 animate-bounce">📝</div>
          <h3 className="text-2xl font-bold mb-3">No drafts found</h3>
          <p className="text-muted-foreground text-lg">Start composing to create your first draft!</p>
        </div>
      )}
    </div>
  );
}
