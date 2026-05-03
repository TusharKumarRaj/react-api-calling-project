# React API Explorer

A minimalistic React application that connects to various public endpoints from [FreeAPI.app](https://freeapi.app/). It features a clean, responsive dark-mode user interface designed to showcase different types of API data.

## Features

- User Authentication (Login and Signup via FreeAPI)
- YouTube Videos Showcase
- Random Products Catalog
- Random Quotes List
- Joke of the Day
- Random Cat Facts
- Meals Database
- Random User Profiles

## Technologies Used

- React (with Vite)
- Vanilla CSS (Custom dark slate theme)
- Fetch API for data retrieval

## Getting Started

Follow these instructions to set up the project locally.

### Installation

1. Clone the repository or download the source code.
2. Navigate to the project directory:
   ```bash
   cd api-calling-project
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Application

To start the development server, run:
```bash
npm run dev
```

Open your browser and navigate to the local URL provided in the terminal (usually `http://localhost:5173/`).

## Project Structure

- `src/App.jsx`: Main application logic, including state management and all API `useEffect` fetch calls.
- `src/App.css`: Stylesheet containing all the layout grids, component designs, and the dark theme variables.
- `src/main.jsx`: Application entry point.
