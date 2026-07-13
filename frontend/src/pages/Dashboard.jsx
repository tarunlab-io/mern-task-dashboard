import { useContext, useEffect, useState } from 'react';
import { TaskContext } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { Plus, LayoutGrid, List } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { tasks, stats, fetchTasks, fetchStats, loading } = useContext(TaskContext);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'list'

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [fetchTasks, fetchStats]);

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const renderKanban = () => {
    const columns = ['To Do', 'In Progress', 'Done'];
    return (
      <div className="kanban-board">
        {columns.map(col => (
          <div key={col} className="kanban-col">
            <h3 className="col-header">
              {col}
              <span className="col-count">{tasks.filter(t => t.status === col).length}</span>
            </h3>
            <div className="col-tasks">
              {tasks.filter(t => t.status === col).map(task => (
                <TaskCard key={task._id} task={task} onEdit={() => handleEdit(task)} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderList = () => (
    <div className="list-view">
      {tasks.map(task => (
        <TaskCard key={task._id} task={task} onEdit={() => handleEdit(task)} isList />
      ))}
      {tasks.length === 0 && <div className="empty-state">No tasks found. Create one!</div>}
    </div>
  );

  return (
    <div className="container dashboard-container animate-fade-in">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Your Tasks</h1>
          <p className="dashboard-subtitle">Manage and track your progress</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsFormOpen(true)}>
          <Plus size={18} /> New Task
        </button>
      </div>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card glass">
            <div className="stat-label">Total Tasks</div>
            <div className="stat-value">{stats.total}</div>
          </div>
          <div className="stat-card glass">
            <div className="stat-label">In Progress</div>
            <div className="stat-value text-primary">{stats.inProgress}</div>
          </div>
          <div className="stat-card glass">
            <div className="stat-label">Done</div>
            <div className="stat-value text-success">{stats.done}</div>
          </div>
          <div className="stat-card glass">
            <div className="stat-label">High Priority</div>
            <div className="stat-value text-danger">{stats.highPriority}</div>
          </div>
        </div>
      )}

      <div className="view-controls">
        <button 
          className={`view-btn ${viewMode === 'kanban' ? 'active' : ''}`}
          onClick={() => setViewMode('kanban')}
        >
          <LayoutGrid size={18} /> Board
        </button>
        <button 
          className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
          onClick={() => setViewMode('list')}
        >
          <List size={18} /> List
        </button>
      </div>

      {loading ? (
        <div className="loading-state">Loading tasks...</div>
      ) : (
        viewMode === 'kanban' ? renderKanban() : renderList()
      )}

      {isFormOpen && (
        <TaskForm task={editingTask} onClose={handleCloseForm} />
      )}
    </div>
  );
};

export default Dashboard;
