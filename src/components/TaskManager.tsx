import React, { useState, useEffect, useRef } from 'react';
import { tasks as initialTasks, subcategories as initialSubcategories } from '../utils/taskData';


interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  createdAt: Date;
  dueDate?: Date;
  tags: string[];
  difficulty: 'very-low' | 'low' | 'medium' | 'high' | 'very-high';
  estimatedTime: number; // 分钟
  category: 'work' | 'study' | 'life' | 'health';
  subcategory: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'overdue';
  parentId?: string;
}

// 子类别定义
interface Subcategory {
  id: string;
  name: string;
  parentCategory: 'work' | 'study' | 'life' | 'health';
  parentSubcategoryId?: string;
}

const TaskManager: React.FC = () => {
  // 使用从taskData.ts导入的任务数据
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState<Omit<Task, 'id' | 'createdAt' | 'completed'>>({
    title: '',
    description: '',
    priority: 'medium',
    tags: [],
    difficulty: 'medium',
    estimatedTime: 30,
    category: 'work',
    subcategory: '开发',
    status: 'not-started',
  });
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [filterCategory, setFilterCategory] = useState<'all' | 'work' | 'study' | 'life' | 'health'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'not-started' | 'in-progress' | 'completed' | 'overdue'>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<'all' | 'very-high' | 'high' | 'medium' | 'low' | 'very-low'>('all');
  const [sortBy, setSortBy] = useState<'createdAt' | 'dueDate' | 'priority' | 'difficulty'>('createdAt');
  const [viewMode, setViewMode] = useState<'list' | 'board'>('list');
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [isManagingSubcategories, setIsManagingSubcategories] = useState(false);

  // 处理添加任务和管理子类别组件的互斥展开
  const handleAddTaskClick = () => {
    if (isManagingSubcategories) {
      setIsManagingSubcategories(false);
    }
    setIsAddingTask(!isAddingTask);
  };

  const handleManageSubcategoriesClick = () => {
    if (isAddingTask) {
      setIsAddingTask(false);
    }
    setIsManagingSubcategories(!isManagingSubcategories);
  };
  const [newSubcategory, setNewSubcategory] = useState<Omit<Subcategory, 'id'>>({
    name: '',
    parentCategory: 'work',
  });
  const taskListRef = useRef<HTMLDivElement>(null);

  // 设置默认用户偏好设置
  useEffect(() => {
    // 默认偏好设置
    setFilterPriority('all');
    setFilterCategory('all');
    setFilterStatus('all');
    setSortBy('createdAt');
    setViewMode('list');
  }, []);

  // 保存滚动位置（仅在会话内）
  useEffect(() => {
    const handleScroll = () => {
      // 仅在会话内保存，不持久化到localStorage
    };

    const taskListElement = taskListRef.current;
    if (taskListElement) {
      taskListElement.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (taskListElement) {
        taskListElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  // 使用从taskData.ts导入的子类别数据
  useEffect(() => {
    setSubcategories(initialSubcategories);
  }, []);



  const handleAddTask = () => {
    if (newTask.title.trim()) {
      const task: Task = {
        ...newTask,
        id: Date.now().toString(),
        createdAt: new Date(),
        completed: false,
      };
      setTasks([...tasks, task]);
      setNewTask({
        title: '',
        description: '',
        priority: 'medium',
        tags: [],
        difficulty: 'medium',
        estimatedTime: 30,
        category: 'work',
        subcategory: '开发',
        status: 'not-started',
      });
      setIsAddingTask(false);
    }
  };

  // 添加子类别
  const handleAddSubcategory = () => {
    if (newSubcategory.name.trim()) {
      const subcategory: Subcategory = {
        ...newSubcategory,
        id: Date.now().toString(),
      };
      setSubcategories([...subcategories, subcategory]);
      setNewSubcategory({
        name: '',
        parentCategory: 'work',
      });
    }
  };

  // 删除子类别
  const handleDeleteSubcategory = (id: string) => {
    setSubcategories(subcategories.filter(sub => sub.id !== id));
  };



  const handleToggleComplete = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    const matchesCategory = filterCategory === 'all' || task.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesDifficulty = filterDifficulty === 'all' || task.difficulty === filterDifficulty;
    return matchesSearch && matchesPriority && matchesCategory && matchesStatus && matchesDifficulty;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'createdAt':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'dueDate':
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      case 'priority':
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      case 'difficulty':
        const difficultyOrder = { 'very-high': 0, high: 1, medium: 2, low: 3, 'very-low': 4 };
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      default:
        return 0;
    }
  });

  return (
    <div className="task-manager">
      <div className="task-manager-header">
        <h2>任务管理</h2>
        <div className="header-buttons">
          <button className="btn btn-primary" onClick={handleAddTaskClick}>
            {isAddingTask ? '取消' : '添加任务'}
          </button>
          <button className="btn btn-secondary" onClick={handleManageSubcategoriesClick}>
            {isManagingSubcategories ? '取消' : '管理子类别'}
          </button>
        </div>
      </div>

      {isAddingTask && (
        <div className="add-task-form card">
          <input
            type="text"
            className="input"
            placeholder="任务标题"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <textarea
            className="input"
            placeholder="任务描述"
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            rows={3}
          />
          <select
            className="input"
            value={newTask.priority}
            onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as 'high' | 'medium' | 'low' })}
          >
            <option value="high">高优先级</option>
            <option value="medium">中优先级</option>
            <option value="low">低优先级</option>
          </select>
          <select
            className="input"
            value={newTask.difficulty}
            onChange={(e) => setNewTask({ ...newTask, difficulty: e.target.value as 'very-low' | 'low' | 'medium' | 'high' | 'very-high' })}
          >
            <option value="very-low">极低难度</option>
            <option value="low">低难度</option>
            <option value="medium">中等难度</option>
            <option value="high">高难度</option>
            <option value="very-high">极高难度</option>
          </select>
          <input
            type="number"
            className="input"
            placeholder="预计时长（分钟）"
            value={newTask.estimatedTime}
            onChange={(e) => setNewTask({ ...newTask, estimatedTime: parseInt(e.target.value) || 0 })}
            min="1"
          />
          <input
            type="datetime-local"
            className="input"
            onChange={(e) => setNewTask({ ...newTask, dueDate: new Date(e.target.value) })}
          />
          <select
            className="input"
            value={newTask.category}
            onChange={(e) => {
              const category = e.target.value as 'work' | 'study' | 'life' | 'health';
              setNewTask({ ...newTask, category, subcategory: subcategories.find(s => s.parentCategory === category)?.name || '' });
            }}
          >
            <option value="work">工作</option>
            <option value="study">学习</option>
            <option value="life">生活</option>
            <option value="health">健康</option>
          </select>
          <select
            className="input"
            value={newTask.subcategory}
            onChange={(e) => setNewTask({ ...newTask, subcategory: e.target.value })}
          >
            {subcategories
              .filter(s => s.parentCategory === newTask.category)
              .map(sub => (
                <option key={sub.id} value={sub.name}>{sub.name}</option>
              ))}
          </select>
          <select
            className="input"
            value={newTask.status}
            onChange={(e) => setNewTask({ ...newTask, status: e.target.value as 'not-started' | 'in-progress' | 'completed' | 'overdue' })}
          >
            <option value="not-started">未开始</option>
            <option value="in-progress">进行中</option>
            <option value="completed">已完成</option>
            <option value="overdue">已延期</option>
          </select>
          <div className="task-actions">
            <button className="btn btn-primary" onClick={handleAddTask}>保存任务</button>
            <button className="btn" onClick={() => setIsAddingTask(false)}>取消</button>
          </div>
        </div>
      )}

      {isManagingSubcategories && (
        <div className="manage-subcategories card">
          <h3>管理子类别</h3>
          <div className="add-subcategory-form">
            <input
              type="text"
              className="input"
              placeholder="子类别名称"
              value={newSubcategory.name}
              onChange={(e) => setNewSubcategory({ ...newSubcategory, name: e.target.value })}
            />
            <select
              className="input"
              value={newSubcategory.parentCategory}
              onChange={(e) => setNewSubcategory({ ...newSubcategory, parentCategory: e.target.value as 'work' | 'study' | 'life' | 'health' })}
            >
              <option value="work">工作</option>
              <option value="study">学习</option>
              <option value="life">生活</option>
              <option value="health">健康</option>
            </select>
            <button className="btn btn-primary" onClick={handleAddSubcategory}>添加子类别</button>
          </div>
          <div className="subcategories-list">
            {subcategories.map(sub => (
              <div key={sub.id} className="subcategory-item">
                <span>{sub.name} ({sub.parentCategory})</span>
                <button className="btn btn-error" onClick={() => handleDeleteSubcategory(sub.id)}>删除</button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="task-controls">
        <div className="task-filters">
          <input
            type="text"
            className="input"
            placeholder="搜索任务"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="input"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value as 'all' | 'high' | 'medium' | 'low')}
          >
            <option value="all">所有优先级</option>
            <option value="high">高优先级</option>
            <option value="medium">中优先级</option>
            <option value="low">低优先级</option>
          </select>
          <select
            className="input"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as 'all' | 'work' | 'study' | 'life' | 'health')}
          >
            <option value="all">所有类别</option>
            <option value="work">工作</option>
            <option value="study">学习</option>
            <option value="life">生活</option>
            <option value="health">健康</option>
          </select>
          <select
            className="input"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as 'all' | 'not-started' | 'in-progress' | 'completed' | 'overdue')}
          >
            <option value="all">所有状态</option>
            <option value="not-started">未开始</option>
            <option value="in-progress">进行中</option>
            <option value="completed">已完成</option>
            <option value="overdue">已延期</option>
          </select>
          <select
            className="input"
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value as 'all' | 'very-high' | 'high' | 'medium' | 'low' | 'very-low')}
          >
            <option value="all">所有难度</option>
            <option value="very-high">极高难度</option>
            <option value="high">高难度</option>
            <option value="medium">中难度</option>
            <option value="low">低难度</option>
            <option value="very-low">极低难度</option>
          </select>
        </div>
        <div className="task-sort-view">
          <select
            className="input"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'createdAt' | 'dueDate' | 'priority' | 'difficulty')}
          >
            <option value="createdAt">按创建时间</option>
            <option value="dueDate">按截止日期</option>
            <option value="priority">按优先级</option>
            <option value="difficulty">按难度</option>
          </select>
          <div className="view-toggle">
            <button 
              className={`btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              列表
            </button>
            <button 
              className={`btn ${viewMode === 'board' ? 'active' : ''}`}
              onClick={() => setViewMode('board')}
            >
              看板
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="task-list" ref={taskListRef}>
          {filteredTasks.map(task => (
            <div key={task.id} id={`task-${task.id}`} className="task-item card">
              <div className="task-header">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleComplete(task.id)}
                />
                <h3 className={task.completed ? 'completed' : ''}>{task.title}</h3>
                <div className="task-tags">
                  <span className={`priority-tag ${task.priority}`}>
                    {task.priority === 'high' ? '高优先级' : task.priority === 'medium' ? '中优先级' : '低优先级'}
                  </span>
                  <span className={`difficulty-tag ${task.difficulty}`}>
                    {task.difficulty === 'very-high' ? '极高难度' : 
                     task.difficulty === 'high' ? '高难度' : 
                     task.difficulty === 'medium' ? '中难度' : 
                     task.difficulty === 'low' ? '低难度' : '极低难度'}
                  </span>
                </div>
              </div>
              {task.description && (
                <p className="task-description">{task.description}</p>
              )}
              <div className="task-meta">
                <div className="task-category">
                  <span className={`category-tag ${task.category}`}>
                    {task.category === 'work' ? '工作' : 
                     task.category === 'study' ? '学习' : 
                     task.category === 'life' ? '生活' : '健康'}
                  </span>
                  <span className="subcategory-tag">{task.subcategory}</span>
                </div>
                <div className="task-info">
                  <span className="estimated-time">{task.estimatedTime} 分钟</span>
                  {task.dueDate && (
                    <span className={`due-date ${new Date(task.dueDate) < new Date() ? 'overdue' : ''}`}>
                      {new Date(task.dueDate).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
              <div className="task-footer">
                <span className="task-date">
                  {new Date(task.createdAt).toLocaleDateString()}
                </span>
                <span className={`status-tag ${task.status}`}>
                  {task.status === 'not-started' ? '未开始' : 
                   task.status === 'in-progress' ? '进行中' : 
                   task.status === 'completed' ? '已完成' : '已延期'}
                </span>
                <button className="btn btn-error" onClick={() => handleDeleteTask(task.id)}>
                  删除
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="task-board" ref={taskListRef}>
          {['not-started', 'in-progress', 'completed', 'overdue'].map(status => (
            <div key={status} className="board-column">
              <h3 className="column-title">
                {status === 'not-started' ? '未开始' : 
                 status === 'in-progress' ? '进行中' : 
                 status === 'completed' ? '已完成' : '已延期'}
              </h3>
              <div className="column-tasks">
                {filteredTasks
                  .filter(task => task.status === status)
                  .map(task => (
                    <div key={task.id} className="board-task card">
                      <h4>{task.title}</h4>
                      <div className="board-task-meta">
                        <span className={`priority-tag ${task.priority}`}>
                          {task.priority === 'high' ? '高' : task.priority === 'medium' ? '中' : '低'}
                        </span>
                        <span className="estimated-time">{task.estimatedTime} 分钟</span>
                      </div>
                      <button className="btn btn-error" onClick={() => handleDeleteTask(task.id)}>
                        删除
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}


      <style>{`
        .task-manager {
          max-width: 1000px;
          margin: 0 auto;
        }
        
        .task-manager-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .task-manager-header h2 {
          font-size: 24px;
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .header-buttons {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        
        .add-task-form {
          margin-bottom: 24px;
        }
        
        .add-task-form input,
        .add-task-form textarea,
        .add-task-form select {
          width: 100%;
          margin-bottom: 12px;
        }
        
        .add-task-form textarea {
          resize: vertical;
        }
        
        .task-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
        }
        
        .manage-subcategories {
          margin-bottom: 24px;
        }
        
        .manage-subcategories h3 {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        
        .add-subcategory-form {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }
        
        .add-subcategory-form input,
        .add-subcategory-form select {
          flex: 1;
          min-width: 200px;
        }
        
        .subcategories-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .subcategory-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 12px;
          background-color: var(--hover-color);
          border-radius: 4px;
        }
        
        .task-controls {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 24px;
        }
        
        .task-filters {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        
        .task-filters input,
        .task-filters select {
          flex: 1;
          min-width: 120px;
        }
        
        @media (max-width: 1024px) {
          .task-filters input,
          .task-filters select {
            min-width: 100px;
          }
        }
        
        .task-sort-view {
          display: flex;
          gap: 12px;
          align-items: center;
          flex-wrap: wrap;
        }
        
        .view-toggle {
          display: flex;
          gap: 4px;
        }
        
        .view-toggle .btn {
          padding: 6px 12px;
          font-size: 14px;
        }
        
        .view-toggle .btn.active {
          background-color: var(--primary-color);
          color: white;
        }
        
        .task-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-height: 600px;
          overflow-y: auto;
          padding-right: 8px;
        }
        
        .task-item {
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: all 0.2s ease;
        }
        
        .task-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }
        
        .task-header {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }
        
        .task-header input[type="checkbox"] {
          width: 18px;
          height: 18px;
          cursor: pointer;
          margin-top: 2px;
        }
        
        .task-header h3 {
          flex: 1;
          font-size: 16px;
          font-weight: 500;
        }
        
        .task-header h3.completed {
          text-decoration: line-through;
          color: var(--text-secondary);
        }
        
        .task-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        
        .priority-tag {
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
        }
        
        .priority-tag.high {
          background-color: rgba(239, 68, 68, 0.2);
          color: var(--error-color);
        }
        
        .priority-tag.medium {
          background-color: rgba(245, 158, 11, 0.2);
          color: var(--warning-color);
        }
        
        .priority-tag.low {
          background-color: rgba(16, 185, 129, 0.2);
          color: var(--success-color);
        }
        
        .difficulty-tag {
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
        }
        
        .difficulty-tag.very-high {
          background-color: rgba(139, 92, 246, 0.2);
          color: var(--secondary-color);
        }
        
        .difficulty-tag.high {
          background-color: rgba(239, 68, 68, 0.2);
          color: var(--error-color);
        }
        
        .difficulty-tag.medium {
          background-color: rgba(245, 158, 11, 0.2);
          color: var(--warning-color);
        }
        
        .difficulty-tag.low {
          background-color: rgba(16, 185, 129, 0.2);
          color: var(--success-color);
        }
        
        .difficulty-tag.very-low {
          background-color: rgba(6, 182, 212, 0.2);
          color: #06b6d4;
        }
        
        .task-description {
          font-size: 14px;
          color: var(--text-secondary);
          margin-left: 30px;
        }
        
        .task-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-left: 30px;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .task-category {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        
        .category-tag {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .category-tag.work {
          background-color: rgba(99, 102, 241, 0.2);
          color: var(--primary-color);
        }
        
        .category-tag.study {
          background-color: rgba(139, 92, 246, 0.2);
          color: var(--secondary-color);
        }
        
        .category-tag.life {
          background-color: rgba(16, 185, 129, 0.2);
          color: var(--success-color);
        }
        
        .category-tag.health {
          background-color: rgba(245, 158, 11, 0.2);
          color: var(--warning-color);
        }
        
        .subcategory-tag {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
          background-color: rgba(148, 163, 184, 0.2);
          color: var(--text-secondary);
        }
        
        .task-info {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        
        .estimated-time {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .due-date {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .due-date.overdue {
          color: var(--error-color);
          font-weight: 500;
        }
        
        .task-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 8px;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .task-date {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .status-tag {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .status-tag.not-started {
          background-color: rgba(148, 163, 184, 0.2);
          color: var(--text-secondary);
        }
        
        .status-tag.in-progress {
          background-color: rgba(99, 102, 241, 0.2);
          color: var(--primary-color);
        }
        
        .status-tag.completed {
          background-color: rgba(16, 185, 129, 0.2);
          color: var(--success-color);
        }
        
        .status-tag.overdue {
          background-color: rgba(239, 68, 68, 0.2);
          color: var(--error-color);
        }
        
        .task-board {
          display: flex;
          gap: 16px;
          overflow-x: auto;
          padding-bottom: 16px;
          max-height: 600px;
        }
        
        .board-column {
          flex: 1;
          min-width: 250px;
          background-color: var(--hover-color);
          border-radius: 8px;
          padding: 16px;
        }
        
        .column-title {
          font-size: 16px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        
        .column-tasks {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-height: 500px;
          overflow-y: auto;
        }
        
        .board-task {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 12px;
        }
        
        .board-task h4 {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
        }
        
        .board-task-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 8px;
        }
        
        @media (max-width: 768px) {
          .task-manager-header {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .header-buttons {
            width: 100%;
            justify-content: space-between;
          }
          
          .add-subcategory-form {
            flex-direction: column;
          }
          
          .task-filters {
            flex-direction: column;
          }
          
          .task-sort-view {
            flex-direction: column;
            align-items: stretch;
          }
          
          .task-meta {
            flex-direction: column;
            align-items: flex-start;
            margin-left: 30px;
          }
          
          .task-footer {
            flex-direction: column;
            align-items: stretch;
          }
          
          .task-board {
            flex-direction: column;
          }
          
          .board-column {
            min-width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default TaskManager;