import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/tasks';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.fetchTasks(filter);
      setTasks(data.tasks);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const addTask = async (title) => {
    const data = await api.createTask(title);
    setTasks(prev => [data.task, ...prev]);
    return data.task;
  };

  const toggleTask = async (id, completed) => {
    const data = await api.updateTask(id, { completed: !completed });
    setTasks(prev => prev.map(t => t.id === id ? data.task : t));
  };

  const editTask = async (id, title) => {
    const data = await api.updateTask(id, { title });
    setTasks(prev => prev.map(t => t.id === id ? data.task : t));
  };

  const removeTask = async (id) => {
    await api.deleteTask(id);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return {
    tasks,
    loading,
    error,
    filter,
    setFilter,
    addTask,
    toggleTask,
    editTask,
    removeTask,
    reload: loadTasks,
  };
};
