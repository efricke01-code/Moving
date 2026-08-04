import { Link } from 'react-router-dom';
import { usePlacesStore } from '../store/placesStore';
import { usePackingStore } from '../store/packingStore';
import { useTasksStore } from '../store/tasksStore';
import { useBudgetStore } from '../store/budgetStore';
import { Badge, Card, ProgressBar, SectionHeader, StarRating } from '../components/ui';

function daysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dateStr);
  due.setHours(0, 0, 0, 0);
  return Math.round((due.getTime() - today.getTime()) / 86400000);
}

function currency(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export default function DashboardPage() {
  const places = usePlacesStore((s) => s.places);
  const boxes = usePackingStore((s) => s.boxes);
  const tasks = useTasksStore((s) => s.tasks);
  const options = useBudgetStore((s) => s.options);
  const expenses = useBudgetStore((s) => s.expenses);
  const totalBudget = useBudgetStore((s) => s.totalBudget);

  const packedCount = boxes.filter((b) => b.packed).length;
  const packingProgress = boxes.length ? (packedCount / boxes.length) * 100 : 0;

  const openTasks = tasks.filter((t) => !t.done);
  const overdueTasks = openTasks.filter((t) => t.dueDate && daysUntil(t.dueDate) < 0);
  const upcomingTasks = [...openTasks]
    .filter((t) => t.dueDate)
    .sort((a, b) => (a.dueDate! < b.dueDate! ? -1 : 1))
    .slice(0, 5);

  const upcomingBoxReminders = boxes
    .filter((b) => b.dueDate && !b.packed)
    .sort((a, b) => (a.dueDate! < b.dueDate! ? -1 : 1))
    .slice(0, 3);

  const topPlaces = [...places].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const selectedOption = options.find((o) => o.selected);
  const estimatedTotal = (selectedOption?.estimate ?? 0) + expenses.reduce((sum, e) => sum + e.estimated, 0);

  return (
    <div>
      <SectionHeader title="Dashboard" subtitle="Your move, at a glance." />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Link to="/places">
          <Card className="p-4 h-full hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Places</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-white">{places.length}</p>
            <p className="text-xs text-slate-400">under consideration</p>
          </Card>
        </Link>
        <Link to="/packing">
          <Card className="p-4 h-full hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Packing</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-white">
              {packedCount}/{boxes.length}
            </p>
            <ProgressBar value={packingProgress} />
          </Card>
        </Link>
        <Link to="/tasks">
          <Card className="p-4 h-full hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Open tasks</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-white">{openTasks.length}</p>
            {overdueTasks.length > 0 && <Badge color="red">{overdueTasks.length} overdue</Badge>}
          </Card>
        </Link>
        <Link to="/budget">
          <Card className="p-4 h-full hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Estimated cost</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-white">{currency(estimatedTotal)}</p>
            <p className="text-xs text-slate-400">of {currency(totalBudget)} budget</p>
          </Card>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-4">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Upcoming deadlines</h3>
          {upcomingTasks.length === 0 && upcomingBoxReminders.length === 0 ? (
            <p className="text-sm text-slate-400">Nothing scheduled yet — add due dates on tasks or boxes.</p>
          ) : (
            <ul className="space-y-2">
              {upcomingTasks.map((t) => {
                const d = daysUntil(t.dueDate!);
                return (
                  <li key={t.id} className="flex items-center justify-between text-sm gap-2">
                    <span className="text-slate-700 dark:text-slate-200">{t.title}</span>
                    <Badge color={d < 0 ? 'red' : d <= 3 ? 'amber' : 'slate'}>
                      {d < 0 ? `${Math.abs(d)}d overdue` : d === 0 ? 'Today' : `in ${d}d`}
                    </Badge>
                  </li>
                );
              })}
              {upcomingBoxReminders.map((b) => {
                const d = daysUntil(b.dueDate!);
                return (
                  <li key={b.id} className="flex items-center justify-between text-sm gap-2">
                    <span className="text-slate-700 dark:text-slate-200">📦 Pack: {b.label}</span>
                    <Badge color={d < 0 ? 'red' : d <= 3 ? 'amber' : 'slate'}>
                      {d < 0 ? `${Math.abs(d)}d overdue` : d === 0 ? 'Today' : `in ${d}d`}
                    </Badge>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Top-rated places</h3>
          {topPlaces.length === 0 ? (
            <p className="text-sm text-slate-400">Add places to start comparing.</p>
          ) : (
            <ul className="space-y-3">
              {topPlaces.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{p.name}</p>
                    <p className="text-xs text-slate-400">{p.city && `${p.city}, ${p.state}`}</p>
                  </div>
                  <StarRating value={p.rating} />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
