Project Summary
The project is an Automated Library Management System designed to facilitate user registration, login, and book management within a university setting. It allows users to register with their university degree, browse categorized bookshelves, and manage their library accounts seamlessly. The system is built with a focus on user experience, providing responsive design and intuitive navigation.

Project Module Description
The project consists of the following functional modules:

Authentication: User registration and login functionalities.
Library Management: Browsing and managing books organized by categories.
User Profiles: Displaying user information and allowing users to manage their accounts.
Directory Tree
shadcn-ui/
├── README.md # Project documentation
├── components.json # Component metadata
├── eslint.config.js # ESLint configuration
├── index.html # Main HTML file
├── package.json # Project metadata and dependencies
├── postcss.config.js # PostCSS configuration
├── public/ # Public assets
│ ├── favicon.svg # Favicon for the application
│ └── robots.txt # Robots.txt for SEO
├── src/ # Source files
│ ├── App.css # Global styles
│ ├── App.tsx # Main application component
│ ├── components/ # UI components
│ ├── contexts/ # React contexts for state management
│ ├── data/ # Sample data for books
│ ├── hooks/ # Custom hooks
│ ├── lib/ # Utility functions
│ ├── pages/ # Page components
│ ├── types/ # Type definitions
│ ├── vite-env.d.ts # Vite environment types
├── tailwind.config.ts # Tailwind CSS configuration
├── template_config.json # Template configuration
├── todo.md # Todo list for features
├── tsconfig.app.json # TypeScript configuration for app
├── tsconfig.json # Base TypeScript configuration
├── tsconfig.node.json # TypeScript configuration for node
└── vite.config.ts # Vite configuration
File Description Inventory
README.md: Documentation for the project.
index.html: Entry point of the application.
package.json: Lists dependencies and scripts.
src/components/: Contains reusable UI components.
src/contexts/: Contains context providers for state management.
src/data/: Sample data for books.
src/pages/: Page components for routing.
src/types/: TypeScript type definitions for user and book entities.
Technology Stack
React: JavaScript library for building user interfaces.
TypeScript: Superset of JavaScript for type safety.
Tailwind CSS: Utility-first CSS framework for styling.
Vite: Build tool that provides a fast development experience.
React Router: For routing and navigation.
TanStack Query: For data fetching and state management.
Usage
Install dependencies:
npm install
Lint the project:
npm run lint
Build the project:
npm run build
Start the development server (command omitted for security).
