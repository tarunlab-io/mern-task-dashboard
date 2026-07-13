import { createContext, useState, useCallback } from 'react';
import axios from 'axios';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const getConfig = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  });

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', getConfig());
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks/stats', getConfig());
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const createTask = async (taskData) => {
    try {
      const res = await axios.post('http://localhost:5000/api/tasks', taskData, getConfig());
      setTasks([res.data, ...tasks]);
      fetchStats();
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, taskData, getConfig());
      setTasks(tasks.map(t => t._id === id ? res.data : t));
      fetchStats();
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, getConfig());
      setTasks(tasks.filter(t => t._id !== id));
      fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, stats, loading, fetchTasks, fetchStats, createTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};
