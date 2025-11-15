# Feedback Management Dashboard - Frontend

A modern React.js frontend application for managing and viewing feedback submissions.

## Features

- **Submit Feedback**: User-friendly form to submit feedback with name, email, message, and rating (1-5)
- **View All Feedbacks**: Display all submitted feedbacks in a clean, responsive table
- **Analytics Dashboard**: Real-time statistics including:
  - Total feedback count
  - Average rating
  - Positive feedback count (rating ≥ 4)
  - Negative feedback count (rating < 3)

## Tech Stack

- **React.js** - UI library
- **TailwindCSS** - Styling framework
- **Axios** - HTTP client for API calls

## Project Structure

```
client/
├── public/              # Static files
├── src/
│   ├── components/     # React components
│   │   ├── Analytics.js
│   │   ├── FeedbackForm.js
│   │   └── FeedbackTable.js
│   ├── services/       # API service layer
│   │   └── api.js
│   ├── App.js          # Main application component
│   ├── index.js        # Entry point
│   └── index.css       # Global styles
├── package.json
└── tailwind.config.js
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/feedback-dashboard-frontend.git
cd feedback-dashboard-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (irreversible)

## Environment Variables

- `REACT_APP_API_URL` - Backend API URL (default: `http://localhost:5000/api`)

## Backend API Requirements

This frontend requires a backend API running with the following endpoints:

- `POST /api/feedback` - Submit feedback
- `GET /api/feedback` - Get all feedbacks
- `GET /api/stats` - Get statistics

See the [backend repository](https://github.com/YOUR_USERNAME/feedback-dashboard-backend) for API details.

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC

