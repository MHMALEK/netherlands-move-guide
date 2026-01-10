# Netherlands Move Guide

A React + Tailwind CSS application that helps users track their progress when moving to the Netherlands. Features a timeline view and a todo list with expandable steps.

## Features

- 📅 **Timeline View**: Visual timeline showing all steps in order
- ✅ **Todo List**: Check off completed steps with progress tracking
- 🔽 **Expandable Steps**: Click to expand/collapse each step
- 🖼️ **Images**: Each step includes a primary image
- 🔗 **Resources**: Links to official sources and references
- 📝 **HTML Content**: Rich text content from API for each step

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## API Integration

The app is set up to fetch data from an API. Currently, it uses mock data. To connect to your API:

1. Update the API endpoint in `src/App.jsx` (line 12)
2. Or set the `VITE_API_BASE_URL` environment variable
3. The API should return an array of steps with this structure:

```json
{
  "id": 1,
  "title": "Step Title",
  "content": "<p>HTML content here</p>",
  "image": "https://example.com/image.jpg",
  "links": [
    { "title": "Link Title", "url": "https://example.com" }
  ],
  "completed": false
}
```

## Project Structure

```
src/
  ├── components/
  │   ├── Timeline.jsx      # Timeline component with expandable steps
  │   └── TodoList.jsx      # Todo list with checkboxes
  ├── services/
  │   └── api.js            # API service functions
  ├── App.jsx               # Main app component
  ├── App.css               # App-specific styles
  ├── index.css             # Global styles with Tailwind
  └── main.jsx              # Entry point
```

## Technologies

- React 19
- Vite
- Tailwind CSS 4
- PostCSS
- Autoprefixer

## Customization

- Update step data in `src/App.jsx` or connect to your API
- Customize colors and styling in Tailwind classes
- Modify the timeline and todo list components as needed
