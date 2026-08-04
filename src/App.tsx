import { NavLink, Route, Routes } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import PlacesPage from './pages/PlacesPage';
import PackingPage from './pages/PackingPage';
import TasksPage from './pages/TasksPage';
import BudgetPage from './pages/BudgetPage';

const navItems = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/places', label: 'Places' },
  { to: '/packing', label: 'Packing' },
  { to: '/tasks', label: "Don't Forget" },
  { to: '/budget', label: 'Budget' },
];

function App() {
  return (
    <div className="min-h-full flex flex-col">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl" role="img" aria-label="moving truck">
              🚚
            </span>
            <h1 className="text-lg font-semibold text-slate-900 dark:text-white">Moving HQ</h1>
          </div>
          <nav className="flex flex-wrap gap-1 sm:ml-6">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/places" element={<PlacesPage />} />
          <Route path="/packing" element={<PackingPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/budget" element={<BudgetPage />} />
        </Routes>
      </main>

      <footer className="text-center text-xs text-slate-400 py-4">
        All data is stored locally in your browser.
      </footer>
    </div>
  );
}

export default App;
