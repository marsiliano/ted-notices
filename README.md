# TED Notices - European Public Procurement Search

A modern React-based web application for searching and viewing public procurement notices from the TED (Tenders Electronic Daily) Europa platform.

## Features

- **Advanced Search** - Search notices by text, notice type, country, date range, and CPV codes
- **Responsive Design** - Mobile-first design with Tailwind CSS
- **Fast Performance** - Optimized with React Query caching and Vite build tool
- **Type-Safe** - Built with TypeScript for reliability
- **User-Friendly** - Clean, intuitive interface with detailed notice views

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **TanStack Query** - Server state management
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Hook Form** - Form management
- **date-fns** - Date formatting

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ted-notices
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── api/              # API client and functions
├── components/       # React components
│   ├── common/      # Reusable UI components
│   ├── layout/      # Layout components
│   └── notices/     # Notice-specific components
├── hooks/           # Custom React hooks
├── pages/           # Page components
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

## Environment Variables

- `VITE_TED_API_BASE_URL` - TED API base URL (default: https://api.ted.europa.eu)
- `VITE_TED_API_VERSION` - TED API version (default: v3)

## TED API

This application uses the official TED Europa API for public procurement data. The API is free and does not require authentication for basic search operations.

- API Documentation: https://docs.ted.europa.eu/api/latest/index.html
- Official TED Website: https://ted.europa.eu

## Building for Production

```bash
npm run build
```

The build output will be in the `dist/` directory, ready for deployment to any static hosting service.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy (automatic on every commit)

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist/` folder to Netlify

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
