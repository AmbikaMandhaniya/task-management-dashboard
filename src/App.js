import React, { useState, useEffect, useMemo } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { configureStore, createSlice } from '@reduxjs/toolkit';
import './App.css';

// MOCK API SERVICE
const mockAPI = {
  tasks: [
    { id: 1, title: 'Complete project documentation', status: 'pending' },
    { id: 2, title: 'Review pull requests', status: 'completed' },
    { id: 3, title: 'Update team on progress', status: 'pending' },
    { id: 4, title: 'Fix reported bugs', status: 'pending' },
    { id: 5, title: 'Prepare presentation slides', status: 'completed' }
  ],

  fetchTasks: () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...mockAPI.tasks]), 300);
    });
  },

  addTask: (task) => {
    return new Promise((resolve) => {
      const newTask = { ...task, id: Date.now() };
      mockAPI.tasks.push(newTask);
      setTimeout(() => resolve(newTask), 200);
    });
  },

  updateTask: (id, updates) => {
    return new Promise((resolve) => {
      const index = mockAPI.tasks.findIndex(t => t.id === id);
      if (index !== -1) {
        mockAPI.tasks[index] = { ...mockAPI.tasks[index], ...updates };
        setTimeout(() => resolve(mockAPI.tasks[index]), 200);
      }
    });
  },

  deleteTask: (id) => {
    return new Promise((resolve) => {
      mockAPI.tasks = mockAPI.tasks.filter(t => t.id !== id);
      setTimeout(() => resolve(id), 200);
    });
  }
};

// REDUX SLICE
const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    filter: 'all',
    searchQuery: '',
    loading: false
  },
  reducers: {
    setTasks: (state, action) => {
      state.items = action.payload;
      state.loading = false;
    },
    addTask: (state, action) => {
      state.items.push(action.payload);
    },
    updateTask: (state, action) => {
      const index = state.items.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteTask: (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

const { setTasks, addTask, updateTask, deleteTask, setFilter, setSearchQuery, setLoading } = tasksSlice.actions;

// REDUX STORE
const store = configureStore({
  reducer: {
    tasks: tasksSlice.reducer
  }
});

// THEME CONTEXT
const ThemeContext = React.createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => React.useContext(ThemeContext);

// TASK FORM COMPONENT
const TaskForm = () => {
  const [title, setTitle] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = await mockAPI.addTask({ title: title.trim(), status: 'pending' });
    dispatch(addTask(newTask));
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        className="task-input"
        required
      />
      <button type="submit" className="btn-add">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        Add Task
      </button>
    </form>
  );
};

// TASK ITEM COMPONENT
const TaskItem = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const dispatch = useDispatch();

  const handleUpdate = async () => {
    if (!editTitle.trim()) return;
    const updated = await mockAPI.updateTask(task.id, { title: editTitle.trim() });
    dispatch(updateTask(updated));
    setIsEditing(false);
  };

  const handleDelete = async () => {
    await mockAPI.deleteTask(task.id);
    dispatch(deleteTask(task.id));
  };

  const handleToggleStatus = async () => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    const updated = await mockAPI.updateTask(task.id, { status: newStatus });
    dispatch(updateTask(updated));
  };

  return (
    <div className={`task-item ${task.status}`}>
      <div className="task-checkbox">
        <input
          type="checkbox"
          checked={task.status === 'completed'}
          onChange={handleToggleStatus}
          id={`task-${task.id}`}
        />
        <label htmlFor={`task-${task.id}`}></label>
      </div>

      <div className="task-content">
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleUpdate}
            onKeyPress={(e) => e.key === 'Enter' && handleUpdate()}
            className="task-edit-input"
            autoFocus
          />
        ) : (
          <span className="task-title">{task.title}</span>
        )}
        <span className={`task-status-badge ${task.status}`}>
          {task.status}
        </span>
      </div>

      <div className="task-actions">
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="btn-icon"
          title="Edit"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M12.5 2.5L15.5 5.5L6.5 14.5H3.5V11.5L12.5 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button
          onClick={handleDelete}
          className="btn-icon btn-delete"
          title="Delete"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M4 5H14M7 8V12M11 8V12M5 5L6 15H12L13 5M8 5V3H10V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

// FILTERS COMPONENT
const Filters = () => {
  const dispatch = useDispatch();
  const { filter, searchQuery } = useSelector(state => state.tasks);

  return (
    <div className="filters-container">
      <div className="search-box">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="search-icon">
          <path d="M9 17A8 8 0 109 1a8 8 0 000 16zM17 17l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          placeholder="Search tasks..."
          className="search-input"
        />
      </div>

      <div className="filter-buttons">
        <button
          onClick={() => dispatch(setFilter('all'))}
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        >
          All
        </button>
        <button
          onClick={() => dispatch(setFilter('pending'))}
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
        >
          Pending
        </button>
        <button
          onClick={() => dispatch(setFilter('completed'))}
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        >
          Completed
        </button>
      </div>
    </div>
  );
};

// TASK LIST COMPONENT
const TaskList = () => {
  const { items, filter, searchQuery } = useSelector(state => state.tasks);

  const filteredTasks = useMemo(() => {
    let filtered = items;

    if (filter !== 'all') {
      filtered = filtered.filter(task => task.status === filter);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [items, filter, searchQuery]);

  if (filteredTasks.length === 0) {
    return (
      <div className="empty-state">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" opacity="0.2"/>
          <path d="M32 20V32L40 40" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        </svg>
        <p>No tasks found</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {filteredTasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
};

// MAIN DASHBOARD COMPONENT
const Dashboard = () => {
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();
  const { items } = useSelector(state => state.tasks);

  useEffect(() => {
    const loadTasks = async () => {
      dispatch(setLoading(true));
      const tasks = await mockAPI.fetchTasks();
      dispatch(setTasks(tasks));
    };
    loadTasks();
  }, [dispatch]);

  const stats = useMemo(() => {
    const total = items.length;
    const completed = items.filter(t => t.status === 'completed').length;
    const pending = items.filter(t => t.status === 'pending').length;
    return { total, completed, pending };
  }, [items]);

  return (
    <div className={`dashboard ${theme}`}>
      <div className="container">
        <header className="header">
          <div className="header-content">
            <h1 className="title">Task Manager</h1>
            <p className="subtitle">Organize and track your tasks efficiently</p>
          </div>
          <button onClick={toggleTheme} className="theme-toggle" title="Toggle theme">
            {theme === 'light' ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 3V5M12 19V21M5 12H3M21 12H19M6.34 6.34L4.93 4.93M19.07 4.93L17.66 6.34M6.34 17.66L4.93 19.07M19.07 19.07L17.66 17.66" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </header>

        <div className="stats">
          <div className="stat-card">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card pending">
            <span className="stat-value">{stats.pending}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat-card completed">
            <span className="stat-value">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        <TaskForm />
        <Filters />
        <TaskList />
      </div>
    </div>
  );
};

// MAIN APP COMPONENT
function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Dashboard />
      </ThemeProvider>
    </Provider>
  );
}

export default App;