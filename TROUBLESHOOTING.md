# Troubleshooting Guide

## Common Issues and Solutions

### 1. Mastra Telemetry Warning

**Error:**
```
Mastra telemetry is enabled, but the required instrumentation file was not loaded.
```

**Solution:**
This warning has been fixed by adding telemetry configuration to the Mastra setup. The warning should no longer appear.

### 2. 404 API Error

**Error:**
```
Error creating stream [Error [AI_APICallError]: Not Found] {
  url: 'https://3yt39qx97wc9hqwwmylrphi4jsxrngjzxnjakkybnxbw.node.k8s.prd.nos.ci/api/chat',
  statusCode: 404
}
```

**Causes:**
- The Nosana endpoint is down or unreachable
- Missing environment configuration
- Network connectivity issues

**Solutions:**

#### Option A: Use Local Ollama (Recommended)
1. Install Ollama: https://ollama.com/download
2. Run Ollama locally:
   ```bash
   ollama serve
   ollama pull qwen3:8b
   ```
3. Create a `.env` file with:
   ```env
   OLLAMA_API_URL=http://127.0.0.1:11434/api
   MODEL_NAME_AT_ENDPOINT=qwen3:8b
   ```

#### Option B: Use OpenAI
1. Get an OpenAI API key
2. Create a `.env` file with:
   ```env
   OPENAI_API_KEY=your-openai-api-key-here
   ```
3. Uncomment the OpenAI model line in `src/mastra/agents/index.ts`

#### Option C: Use Alternative Endpoint
If the Nosana endpoint is down, try using a different Ollama endpoint or wait for it to come back online.

### 3. Missing Environment Configuration

**Error:**
```
Environment variables not found
```

**Solution:**
Run the setup script:
```bash
./setup-env.sh
```

Or manually create a `.env` file with the required configuration.

### 4. Gmail API Issues

**Error:**
```
Gmail API authentication failed
```

**Solution:**
1. Set up Google Cloud Console project
2. Enable Gmail API
3. Create OAuth2 credentials
4. Add credentials to `.env`:
   ```env
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-client-secret
   GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/callback/google
   ```

## Quick Setup

1. **Run the setup script:**
   ```bash
   ./setup-env.sh
   ```

2. **Start the development servers:**
   ```bash
   # Terminal 1: Start the UI
   npm run dev:ui
   
   # Terminal 2: Start the agent server
   npm run dev:agent
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Agent Playground: http://localhost:4111

## Environment Variables Reference

| Variable | Description | Default |
|----------|-------------|---------|
| `OLLAMA_API_URL` | Ollama API endpoint | `http://127.0.0.1:11434/api` |
| `MODEL_NAME_AT_ENDPOINT` | Model name to use | `qwen3:8b` |
| `OPENAI_API_KEY` | OpenAI API key (optional) | - |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | - |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | - |
| `LOG_LEVEL` | Logging level | `info` |

## Still Having Issues?

1. Check the console logs for detailed error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed: `npm install`
4. Try restarting the development servers
5. Check network connectivity if using remote endpoints

## Support

If you continue to experience issues:
1. Check the [Discord channel](https://discord.com/channels/236263424676331521/1354391113028337664)
2. Review the main README.md for additional setup instructions
3. Ensure you're using the latest version of the codebase
