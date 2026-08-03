#!/bin/bash

# Configuration
PORT=8080
URL="http://localhost:${PORT}"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "$DIR"

echo "=================================================="
echo "🚀 Launching Sourabh Rustagi Portfolio Website"
echo "=================================================="
echo "Directory: $DIR"
echo "URL:       $URL"
echo "=================================================="

# Function to check if port is in use
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "⚠️  Server is already running on port $PORT."
    echo "🌐 Opening browser at $URL..."
    open "$URL"
else
    echo "🌐 Starting local web server on port $PORT..."
    # Open browser after 1 second delay in background
    (sleep 1 && open "$URL") &
    python3 -m http.server $PORT
fi
