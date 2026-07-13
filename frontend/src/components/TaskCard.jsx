import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { Calendar, Trash2, Edit2, AlertCircle } from 'lucide-react';
import './TaskCard.css';

const TaskCard = ({ task, onEdit, isList }) => {
  const { deleteTask } = useContext(TaskContext);

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'High': return 'priority-high';
      case 'Medium': return 'priority-medium';
      case 'Low': return 'priority-low';
      default: return '';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'To Do': return 'todo';
      case 'In Progress': return 'in-progress';
      case 'Done': return 'done';
      default: return '';
    }
  };

  return (
    <div className={`task-card glass animate-fade-in ${isList ? 'list-mode' : ''}`}>
      <div className="task-header">
        <span className={`badge ${getStatusClass(task.status)}`}>{task.status}</span>
        <div className="task-actions">
          <button onClick={onEdit} className="icon-btn edit-btn" title="Edit Task">
            <Edit2 size={16} />
          </button>
          <button onClick={() => deleteTask(task._id)} className="icon-btn delete-btn" title="Delete Task">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      <h4 className="task-title">{task.title}</h4>
      <p className="task-desc">{task.description}</p>
      
      <div className="task-footer">
        <div className={`task-meta ${getPriorityClass(task.priority)}`}>
          <AlertCircle size={14} />
          {task.priority}
        </div>
        {task.dueDate && (
          <div className="task-meta date">
            <Calendar size={14} />
            {new Date(task.dueDate).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
