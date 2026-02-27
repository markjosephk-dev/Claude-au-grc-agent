#!/bin/bash
# scripts/setup.sh — initialise git and install dependencies

set -e

echo "🇦🇺 Setting up AU GRC Agent..."

# Git init
if [ ! -d ".git" ]; then
  git init
  git add .
  git commit -m "Initial commit — AU GRC Agent (IRAP / Essential Eight)"
  echo "✓ Git repository initialised"
fi

# Copy env file
if [ ! -f ".env" ]; then
  cp .env.example .env
  echo "✓ .env created — add your ANTHROPIC_API_KEY"
fi

# Install TypeScript dependencies
echo "Installing TypeScript dependencies..."
npm install
npm run build
echo "✓ TypeScript build complete"

# Install Python dependencies
echo "Installing Python dependencies..."
cd python
pip install -e . --quiet
cd ..
echo "✓ Python package installed"

echo ""
echo "Setup complete! Next steps:"
echo "  1. Add your ANTHROPIC_API_KEY to .env"
echo "  2. Run: npm run start -- --framework 'Essential Eight' --maturity-target 2 --scope 'demo' examples/sample-ssp.md"
echo "  3. Or Python: au-grc-agent --framework 'Essential Eight' --maturity-target 2 --scope 'demo' ../examples/sample-ssp.md"
