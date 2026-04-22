StreamPulse: A Cinematic Netflix Clone
StreamPulse is a high-performance movie streaming interface built with React 18, Tailwind CSS, and TMDB API. It features a dynamic hero banner, categorized movie rows, and an interactive trailer system.

🚀 Key Features
Real-time Data: Fetches the latest trending, top-rated, and genre-specific movies from the TMDB database.

Dynamic Hero Banner: Features a random "Netflix Original" on every refresh with smooth text truncation.

Interactive Trailers: Integration with youtube-react and movie-trailer to play trailers instantly upon clicking a poster.

"My List" Persistence: Save your favorite movies to a custom row using Local Storage.

Pro UX: * Responsive Navbar that transitions on scroll.

Detail Modals with dynamic, color-coded ratings.

Smart Scroll Locking and keyboard 'Esc' support.

Fluid hover animations and cinematic styling.

🛠️ Tech Stack
Framework: React (Vite)

Styling: Tailwind CSS (with tailwind-scrollbar-hide)

Icons: Lucide-React

State Management: React Hooks (useState, useEffect)

API Client: Axios

Animations: Framer Motion

📦 Installation & Setup
Clone the repository:

Bash
git clone https://github.com/your-username/streampulse.git
Install dependencies:

Bash
npm install
Set up Environment Variables:
Create a .env file in the root directory and add your TMDB API Key:

Plaintext
VITE_TMDB_API_KEY=your_api_key_here
Start the development server:

Bash
npm run dev
📂 Project Structure
Plaintext
src/
├── api/
│   ├── axios.js      # Base Axios configuration
│   └── requests.js   # API endpoint definitions
├── components/
│   ├── Navbar.jsx    # Sticky navigation with scroll logic
│   ├── Banner.jsx    # Hero section with random movie fetch
│   ├── Row.jsx       # Horizontal scrolling movie lists
│   └── Modal.jsx     # Detailed view with YouTube player
├── App.jsx           # Main application shell
└── index.css         # Global styles and Tailwind imports
