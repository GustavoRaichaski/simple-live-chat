
# Simple Live Chat

A simple real-time chat project, developed with React, Vite, TailwindCSS and Node.js (Express + Socket.io).

## Features

- Send and receive messages in real time
- Modern and responsive interface
- Simple login with username

## Technologies Used

- **Frontend:** React, Vite, TailwindCSS
- **Backend:** Node.js, Express, Socket.io

## How to Run the Project

### Prerequisites

- Node.js

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/GustavoRaichaski/simple-live-chat.git
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

### Running the server

1. Go to the `server` folder:

   ```bash
   cd server
   ```

2. Start the backend server:

   ```bash
   node server.js
   ```

### Running the frontend

1. Go back to the project root:

   ```bash
   cd ..
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Access [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```text
├── server/
│   └── server.js
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```
