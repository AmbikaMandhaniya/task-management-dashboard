# Task Management Dashboard

A modern, responsive task management application built with React.js and Redux Toolkit.


## Features

- Add new tasks with a title
- Edit existing task titles
- Delete tasks
- Mark tasks as Complete or Pending
- Filter tasks by status (All, Pending, Completed)
- Search tasks by title
- Toggle between Light and Dark themes
- Fully responsive design for mobile, tablet, and desktop

## Tech Stack

- **Frontend**: React.js (Functional Components with Hooks)
- **State Management**: Redux Toolkit
- **Styling**: CSS3
- **API**: Mock API for simulated backend operations

## Installation & Setup

1. Clone the repository:
```bash
git clone https://github.com/YOUR-USERNAME/task-management-dashboard.git
cd task-management-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Usage

### Managing Tasks
- **Add a Task**: Enter a title in the input field and click "Add Task" or press Enter
- **Edit a Task**: Click the pencil icon, modify the title, and press Enter or click outside to save
- **Delete a Task**: Click the trash icon to remove the task
- **Toggle Status**: Click the checkbox to mark a task as Complete or Pending

### Filtering & Searching
- **Filter Tasks**: Use the All, Pending, or Completed buttons to filter your view
- **Search Tasks**: Type in the search box to find tasks by title (works with active filters)

### Theme
- Click the sun/moon icon in the header to switch between Light and Dark themes

## Project Structure

```
task-management-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main application with all components and Redux setup
│   ├── App.css         # All styles and responsive design
│   └── index.js        # Entry point
├── package.json
└── README.md
```

## Key Implementation Details

### State Management
- Redux Toolkit with `createSlice` for task management
- Centralized store with actions for add, update, delete, filter, and search operations

### Mock API
- Simulates backend with async operations
- Realistic response delays (200-300ms)
- CRUD operations: fetch, add, update, delete

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px (mobile), 640px (tablet)
- Touch-friendly UI elements

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Assignment Requirements Met

✅ Task Management (Display, Add, Edit, Delete)  
✅ Task Status Management (Pending/Completed toggle)  
✅ Filter Tasks (All, Pending, Completed)  
✅ Search Tasks by title  
✅ Mock API with async operations  
✅ Light/Dark Theme toggle  
✅ React.js with Hooks  
✅ Redux Toolkit for state management  
✅ Clean, readable code structure  
✅ Mobile responsive design  
✅ No errors, works correctly  


## License

This project was created as part of a technical assignment.