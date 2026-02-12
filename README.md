# AI Factory 🤖

A futuristic SaaS platform for creating private AI agents without coding. Built with Next.js, Supabase, and Google Gemini AI.

![AI Factory](https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=next.js)
![Supabase](https://img.shields.io/badge/Supabase-Backend-green?style=for-the-badge&logo=supabase)
![Gemini](https://img.shields.io/badge/Google-Gemini-blue?style=for-the-badge&logo=google)

## ✨ Features

### 🎨 Futuristic UI
- **Dark Cyber Theme**: Deep red (#F42328) and dark black (#0D0D0C) color scheme
- **Glassmorphism Effects**: Modern glass-like UI components with backdrop blur
- **Neon Glow Animations**: Interactive hover effects and smooth transitions
- **Animated Starfield Background**: Dynamic particle system for immersive experience

### 🤖 AI Capabilities
- **Google Gemini Integration**: Powered by Gemini 1.5 Flash for fast responses
- **Vector Embeddings**: pgvector-based similarity search for file knowledge
- **Behavior Locking**: Enforce allowed/denied topics for controlled AI responses
- **Hybrid Knowledge**: Combines uploaded file content with general AI knowledge
- **Smart Fallback**: Graceful error handling and service availability checks

### 🔐 Authentication
- **Email/Password Auth**: Secure authentication via Supabase
- **Google OAuth**: One-click sign-in with Google
- **Session Management**: Automatic session handling and user state

### 📁 File Management
- **File Upload**: Direct upload to Supabase Storage
- **Text Processing**: Automatic text extraction and chunking
- **Embedding Generation**: Convert files to searchable vector embeddings
- **Knowledge Base**: AI answers questions based on uploaded documents

### 💬 Chat Interface
- **Real-time Chat**: Interactive 3-panel chat interface
- **Message History**: Persistent conversation storage
- **Typing Indicators**: Visual feedback during AI processing
- **Knowledge Base Panel**: View uploaded files and sources

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- Google Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/premchothe07/aifactory.git
   cd aifactory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   GEMINI_API_KEY=your-gemini-api-key
   ```

4. **Set up Supabase database**
   
   Run these SQL migrations in your Supabase SQL Editor (in order):
   - `supabase/migrations/20240101000000_initial_schema.sql`
   - `supabase/migrations/20240101000001_user_schema.sql`
   - `supabase/migrations/20240101000002_vector_embeddings.sql`

5. **Configure Supabase Authentication**
   
   In your Supabase Dashboard:
   - Enable Email provider in Authentication → Providers
   - Enable Google provider and add OAuth credentials
   - Add callback URL: `http://localhost:3000/auth/callback`

6. **Run the development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000)

## 📚 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS + Custom CSS
- **Animation**: Framer Motion
- **Backend**: Supabase (Auth, Database, Storage)
- **AI**: Google Gemini 1.5 Flash
- **Vector DB**: pgvector (Supabase extension)
- **Language**: TypeScript

## 🗂️ Project Structure

```
aifactory/
├── src/
│   ├── app/                    # Next.js app router pages
│   │   ├── api/               # API routes
│   │   │   ├── chat/          # Chat endpoint
│   │   │   └── embeddings/    # File processing
│   │   ├── dashboard/         # Dashboard pages
│   │   ├── login/             # Auth pages
│   │   └── signup/
│   ├── components/            # React components
│   │   ├── auth/             # Authentication forms
│   │   ├── dashboard/        # Dashboard components
│   │   ├── home/             # Landing page sections
│   │   ├── layout/           # Layout components
│   │   └── ui/               # Reusable UI components
│   └── lib/                   # Utilities and integrations
│       ├── ai/               # AI engine modules
│       │   ├── gemini.ts     # Gemini integration
│       │   ├── embeddings.ts # Vector operations
│       │   ├── behavior-lock.ts
│       │   └── response-engine.ts
│       └── supabase/         # Supabase clients
└── supabase/
    └── migrations/            # Database migrations
```

## 🔧 Configuration

### Gemini API Key
Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

### Supabase Setup
1. Create a new project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from Settings → API
3. Enable pgvector extension in Database → Extensions

### Google OAuth
1. Create OAuth credentials in [Google Cloud Console](https://console.cloud.google.com)
2. Add authorized redirect URI: `https://your-project.supabase.co/auth/v1/callback`
3. Add credentials to Supabase Dashboard

## 📖 Usage

### Creating an AI
1. Sign up or log in
2. Click "Create New AI"
3. Fill in AI details (name, purpose, behavior rules)
4. Upload knowledge files (.txt supported)
5. Click "Create AI"

### Chatting with AI
1. Go to Dashboard
2. Click on an AI card
3. Type your message in the chat interface
4. AI responds using file knowledge + general knowledge

### Managing AIs
- **Delete**: Remove an AI and all its data
- **Regenerate Key**: Create a new API key for the AI

## 🚧 Known Limitations

- **File Support**: Currently only `.txt` files are supported for embeddings
- **PDF/DOCX**: Not yet supported due to library compatibility issues
- **Edit AI**: Edit functionality is not yet implemented

## 🛣️ Roadmap

- [ ] PDF and DOCX file support
- [ ] Streaming AI responses
- [ ] Edit AI configuration
- [ ] Conversation history export
- [ ] API rate limiting
- [ ] Multi-language support
- [ ] AI analytics dashboard

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js and Google Gemini
