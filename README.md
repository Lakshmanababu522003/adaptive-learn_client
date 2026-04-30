# Adaptive Learning Path Builder

A production-quality frontend for building intelligent, adaptive learning flows. This visual tool allows curriculum designers to create branching paths based on student performance metrics.

## Tech Stack

- **React + TypeScript + Vite**: Modern, fast development environment.
- **TailwindCSS**: Utility-first styling for a clean, professional UI.
- **React Flow (@xyflow/react)**: Powerful graph-based canvas for visual building.
- **Zustand**: Lightweight and performant state management.
- **React Hook Form**: Robust form handling for properties editing.
- **Axios**: Configured for mock API calls, ready for backend integration.
- **Lucide React**: Beautiful, consistent iconography.

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
# Clone the repository and enter the client directory
cd Client

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`.

## Key Features

### 1. Component Library
- Draggable items representing learning units and assessments.
- Real-time search and filtering.
- Visual indicators for component types and durations.

### 2. Graph Builder Canvas
- Smooth drag-and-drop interaction.
- Smart edge connections with branching logic.
- MiniMap and Controls for easy navigation.
- Grid snapping for clean layouts.
- Undo/Redo history support.

### 3. Conditional Logic
- Configure complex transitions between nodes.
- Support for metrics: Score, Completion, Time Spent, etc.
- Operators: Equals, Less Than, Greater Than, Between.

### 4. Persistence & Mock API
- Fully functional without a backend using a local mock service layer.
- Persistence across reloads using browser `localStorage`.
- Simulated network delays to mimic real-world performance.

## Backend Integration

The application is architected to be easily integrated with a Spring Boot (or any other) backend.

### Mock API Location
The mock services are located in `src/services/mockApi/`. 

- `componentsApi.ts`: Handles fetching available learning components.
- `learningPathApi.ts`: Handles CRUD operations for learning paths.

### Integration Steps
1. Update `VITE_API_BASE_URL` in `.env`.
2. Replace the `Promise` logic in the mock services with real `httpClient` (Axios) calls.
3. Ensure the backend implements the JSON contracts defined in `src/types/`.

## Project Structure

```text
src/
├── components/         # Reusable UI components
│   ├── canvas/         # React Flow custom nodes and canvas
│   ├── properties/     # Node and Edge editing panels
│   └── sidebar/        # Component library
├── hooks/              # Custom React hooks (useBuilder)
├── pages/              # Main application views (Dashboard, Builder)
├── services/           # API service layer (Mock & Client)
├── store/              # Zustand global state management
├── types/              # TypeScript interfaces and types
├── utils/              # Graph serialization and helper functions
└── styles/             # Global CSS and Tailwind configuration
```
