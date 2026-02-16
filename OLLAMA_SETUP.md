# 🤖 Ollama AI Integration Guide

## What is Ollama?

**Ollama** is a free, open-source tool that lets you run AI models locally on your computer. No cloud, no subscriptions, no API keys needed!

### Why Ollama > OpenAI?

| Feature      | Ollama          | OpenAI                  |
| ------------ | --------------- | ----------------------- |
| **Cost**     | 🆓 FREE         | 💰 $0.03+ per 1K tokens |
| **Privacy**  | 🔒 100% Local   | ☁️ Data sent to cloud   |
| **Internet** | ❌ Not required | ✅ Required             |
| **Speed**    | ⚡ Fast (local) | 🌐 Network dependent    |
| **Setup**    | Easy            | Requires API key        |

## Installation

### macOS

```bash
# Using Homebrew
brew install ollama

# Or download from https://ollama.ai
```

### Linux

```bash
curl -fsSL https://ollama.ai/install.sh | sh
```

### Windows

Download from [https://ollama.ai/download/windows](https://ollama.ai/download/windows)

## Quick Start

### 1. Install a Model

Choose one of these models:

```bash
# Llama 2 (Recommended - Best quality, general purpose)
ollama pull llama2

# Mistral (Faster, lighter - 4GB RAM)
ollama pull mistral

# CodeLlama (Best for technical/developer resumes)
ollama pull codellama
```

**Model Comparison:**

| Model          | Size  | RAM Needed | Best For                    |
| -------------- | ----- | ---------- | --------------------------- |
| **llama2**     | 3.8GB | 8GB        | General use, best quality   |
| **mistral**    | 4.1GB | 8GB        | Faster, lighter weight      |
| **codellama**  | 3.8GB | 8GB        | Technical/developer resumes |
| **llama2:13b** | 7.4GB | 16GB       | Even better quality         |

### 2. Start Ollama

```bash
ollama serve
```

This starts Ollama server at `http://localhost:11434`

Keep this terminal window open while using the app!

### 3. Configure the App

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_OLLAMA_API_URL=http://localhost:11434
VITE_OLLAMA_MODEL=llama2
```

### 4. Restart Dev Server

```bash
npm run dev
```

That's it! The AI now uses Ollama! 🎉

## Usage in the App

### AI Summary Generation

1. Fill in your personal info, experience, education, skills
2. Go to "Summary" section
3. Click **"AI Generate"**
4. Ollama analyzes your data and generates a personalized summary!

### AI Bullet Points

1. Add an experience entry
2. Click **"AI Generate Bullets"** for that position
3. Ollama creates role-specific, achievement-focused bullets!

## No Ollama? No Problem!

The app works perfectly **without Ollama**:

- ✅ Intelligent template-based generation
- ✅ Analyzes your data (years of experience, skills, role)
- ✅ Generates personalized, role-specific content
- ✅ No setup required!

Ollama just makes it even better with more natural language.

## Advanced Configuration

### Using Different Models

```bash
# List available models
ollama list

# Pull a larger, better model (needs 16GB RAM)
ollama pull llama2:13b

# Use it in .env
VITE_OLLAMA_MODEL=llama2:13b
```

### GPU Acceleration

Ollama automatically uses your GPU if available (NVIDIA, AMD, Apple Silicon M1/M2).

### Running as Service

**macOS/Linux:**

```bash
# Create a system service (runs on startup)
sudo ollama serve
```

**Windows:**

Ollama runs as a Windows service automatically after installation.

## Deployment Options

### Option 1: Docker (Recommended for Production)

```bash
# Start Ollama in Docker
docker run -d -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama

# Pull model in container
docker exec -it ollama ollama pull llama2
```

Update your production `.env`:

```env
VITE_OLLAMA_API_URL=http://your-ollama-server:11434
VITE_OLLAMA_MODEL=llama2
```

### Option 2: Cloud Deployment

Deploy Ollama on any cloud provider:

**AWS EC2:**

- Instance type: `t3.large` or larger (8GB+ RAM)
- Ubuntu 22.04 LTS
- Install Ollama, pull model
- Open port 11434
- Point app to your EC2 URL

**Google Cloud / Azure:**

- Similar setup as AWS
- Use compute instances with 8GB+ RAM

**Railway / Render:**

- Use Docker image `ollama/ollama`
- Configure persistent volume for models
- Expose port 11434

### Option 3: Hybrid (Fallback Only)

Don't want to deploy Ollama? The app works great with just the intelligent fallback:

1. Don't set `VITE_OLLAMA_API_URL`
2. The app automatically uses template-based generation
3. Still analyzes user data intelligently!

## Troubleshooting

### "Ollama not available" message

```bash
# Check if Ollama is running
curl http://localhost:11434/api/tags

# If not running, start it
ollama serve
```

### Model not found

```bash
# List installed models
ollama list

# Pull the model specified in .env
ollama pull llama2
```

### Slow generation

- Use a smaller model like `mistral`
- Ensure you have enough RAM (8GB minimum)
- Close other heavy applications
- Consider GPU acceleration

### Port 11434 already in use

```bash
# Find process using port
lsof -ti:11434

# Kill it
kill -9 <PID>

# Start Ollama again
ollama serve
```

## Performance Tips

1. **Use the right model:**
   - `mistral` for speed
   - `llama2` for quality
   - `codellama` for technical resumes

2. **Adjust temperature** (optional):
   - Lower (0.5) = more focused, consistent
   - Higher (0.9) = more creative, varied

3. **Provide good data:**
   - More details = better AI output
   - Fill in experience, skills, education
   - Add projects and achievements

## Security & Privacy

✅ **100% Private:**

- All processing happens on YOUR machine
- No data sent to external servers
- No tracking or telemetry

✅ **Offline Capable:**

- Works without internet (after model download)
- Perfect for sensitive resumes

## Cost Comparison

### Ollama (Free)

- **Setup:** One-time installation
- **Cost per resume:** $0.00
- **1000 resumes:** $0.00

### OpenAI

- **Setup:** API key required
- **Cost per resume:** ~$0.10 - $0.30
- **1000 resumes:** $100 - $300

**Savings with Ollama: $100 - $300+ per 1000 resumes!** 💰

## Support

- **Ollama Docs:** https://ollama.ai
- **Models Library:** https://ol lama.ai/library
- **GitHub:** https://github.com/jmorganca/ollama

## Conclusion

Ollama gives you:

- 🆓 **Free** AI generation
- 🔒 **Private** and secure
- ⚡ **Fast** local processing
- 🎯 **High-quality** results

Perfect for building professional resumes without any costs or privacy concerns!

---

**Ready to try it?** Install Ollama and watch your resume builder become even more powerful! 🚀
