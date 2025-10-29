# Inputs App

A simple React application showcasing form handling and reusable components. It includes two independent blocks — `Card` for displaying styled content and `LoginForm` for user input. Built with Vite for fast development and Bootstrap 5 for styling.

## 🚀 Technologies

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Bootstrap 5](https://getbootstrap.com/)
- CSS (custom styling)

## 📁 Project Structure
src/ ├── assets/               # Static resources (images, fonts)
     ├── components/ 
     │   ├── Card.jsx          # Reusable styled content block 
     │   └── LoginForm.jsx     # Controlled login form 
     ├── App.jsx               # Main application component 
     ├── index.css             # Global styles 
     ├── main.jsx              # Entry point public/ 
     ├── index.html            # HTML template 
     ├── package.json          # Dependencies and scripts         
     ├── vite.config.js        # Vite configuration 



## 🧩 Components

### `Card.jsx`
- Props: `title`, `subtitle`, `isHighlighted`, `children`
- Renders a styled block with optional content
- Can be reused for various UI sections

### `LoginForm.jsx`
- Controlled form with `username` and `password` fields
- Uses Bootstrap classes for layout and styling
- Handles `onSubmit` with console logging

## 📦 Installation & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev