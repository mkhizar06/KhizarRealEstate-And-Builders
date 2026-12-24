# Khizar Real Estate & Builders

A full-stack web application for **Khizar Real Estate & Builders** (Bahria Enclave, Islamabad), featuring an AI-powered real estate & construction assistant, dynamic MongoDB project portfolio, and customer inquiry management.

**Live Demo:** https://khizar-real-estate-and-builders.vercel.app/

## Features

- **AI Real Estate & Construction Chatbot**: Interactive floating assistant (`Ask Khizar AI`) powered by Google Gemini (`@ai-sdk/google`) with live portfolio context from MongoDB.
- **Dynamic Project Portfolio (`/projects`)**: Fetches residential construction projects from MongoDB with real-time search, sector filtering, and status filtering (`All`, `Ongoing`, `Completed`).
- **Property Inquiry & Contact Forms (`/inquiry`, `/contact`)**: Validates and stores customer quotations and inquiries directly in MongoDB.
- **Responsive Design**: Mobile-friendly layout with a collapsible hamburger navigation menu.

## Tech Stack

- **Backend**: Node.js (ES Modules), Express 5
- **Templating**: EJS (Server-Side Rendering with reusable partials)
- **Database**: MongoDB Atlas & Mongoose
- **AI Integration**: Vercel AI SDK (`ai`) + `@ai-sdk/google` (`gemini-3.5-flash-lite`)
- **Deployment**: Vercel

## Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/mkhizar06/KhizarRealEstate-And-Builders.git
   cd KhizarRealEstate-And-Builders
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your credentials:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
   ```

4. **Seed initial projects into MongoDB**
   ```bash
   node seed/seedProjects.js
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.
