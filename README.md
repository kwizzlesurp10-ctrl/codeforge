# CodeForge Agent

## Overview

CodeForge Agent is a platform offering customizable, open-source-powered AI agents that autonomously handle repetitive development tasks such as code review, refactoring, test generation, and documentation. It leverages fine-tuned and inference-optimized models from Hugging Face.

## Features

- **Deep Integration with Cursor IDE:** Seamless integration via custom agent extensions
- **Flexible Model Selection:** Utilize models like Qwen-2.5, DeepSeek-R1, and Llama-3.1 variants
- **Freemium Monetization Model:** Free tier with limited agent runs per day; Pro tier with usage credits or monthly subscription

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Hugging Face API token ([Get one here](https://huggingface.co/settings/tokens))

### Installation

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/yourusername/codeforge-agent.git
   cd codeforge-agent
   ```

2. **Install Dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Set Up Environment Variables:**
   Create a `.env` file in the `backend` directory:
   ```env
   HF_API_KEY=your_huggingface_api_key
   PORT=3000
   NODE_ENV=development
   ```

4. **Run the Server:**
   ```bash
   npm run dev
   ```

5. **Test the API:**
   Send a POST request to `http://localhost:3000/api/generate`:
   ```bash
   curl -X POST http://localhost:3000/api/generate \
     -H "Content-Type: application/json" \
     -d '{"prompt": "Write a hello world function in TypeScript"}'
   ```

## Architecture

See [docs/Architecture.md](docs/Architecture.md) for detailed architecture documentation.

## Monetization

See [docs/monetization-plan.md](docs/monetization-plan.md) for monetization strategy.

## Contributing

Contributions are welcome! Please refer to the [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

# codeforge
# codeforge
