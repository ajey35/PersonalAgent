#!/bin/bash

# Setup script for Agent Challenge environment

echo "🚀 Setting up Agent Challenge environment..."

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cat > .env << 'EOF'
# Environment Configuration for Agent Challenge

# Ollama Configuration
# Use the shared Nosana endpoint (recommended for development)
OLLAMA_API_URL=https://3yt39qx97wc9hqwwmylrphi4jsxrngjzxnjakkybnxbw.node.k8s.prd.nos.ci/api
MODEL_NAME_AT_ENDPOINT=qwen3:8b

# Alternative: Use local Ollama (uncomment if you have Ollama running locally)
# OLLAMA_API_URL=http://127.0.0.1:11434/api
# MODEL_NAME_AT_ENDPOINT=qwen3:8b

# OpenAI Configuration (uncomment to use OpenAI instead)
# OPENAI_API_KEY=your-openai-api-key-here

# Gmail API Configuration
# Add your Gmail API credentials here
# GOOGLE_CLIENT_ID=your-google-client-id
# GOOGLE_CLIENT_SECRET=your-google-client-secret
# GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/callback/google

# Mastra Configuration
LOG_LEVEL=info

# Disable Mastra telemetry to avoid warnings
MASTRA_TELEMETRY_DISABLED=true
EOF
    echo "✅ .env file created successfully!"
else
    echo "⚠️  .env file already exists, skipping creation."
fi

echo ""
echo "🔧 Environment setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. If you want to use local Ollama, uncomment the local OLLAMA_API_URL in .env"
echo "2. If you want to use OpenAI, uncomment OPENAI_API_KEY and add your key"
echo "3. For Gmail functionality, add your Google API credentials"
echo "4. Run 'npm run dev:ui' to start the frontend"
echo "5. Run 'npm run dev:agent' to start the agent server"
echo ""
echo "🎉 Happy coding!"
