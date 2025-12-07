# Flash Sale Frontend

A modern React frontend application built with best practices, SOLID principles, Atomic Design, and clean architecture.

## 🏗️ Architecture

## 📁 Project Structure

```
src/
├── components/          # UI Layer
│   ├── atoms/          # Basic components
│   ├── molecules/      # Simple combinations
│   ├── organisms/      # Complex components
│   └── templates/      # Page layouts
├── pages/              # Page components
├── hooks/              # Logic Layer - Custom hooks
├── services/           # Data Layer - API services
│   └── api/
├── types/              # TypeScript types
│   └── validation.ts  # Zod schemas
└── utils/              # Utility functions
```

## 🛠️ Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Zod** - Schema validation
- **React Hook Form** - Form management
- **Axios** - HTTP client

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔧 Environment Variables

Copy `.env.example` to `.env` and configure your environment variables:

```bash
cp .env.example .env
```

Then edit `.env` with your configuration:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3001/api
```

**Available Variables:**
- `VITE_API_BASE_URL` - Base URL for the backend API (default: `http://localhost:3001/api`)

**Note:** The `.env` file is gitignored and should not be committed. Use `.env.example` as a template.

## 📄 License

MIT

