import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TaskProvider } from './TaskContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <TaskProvider>
    <App />
  </TaskProvider>,
)
