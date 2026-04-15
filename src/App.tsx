import React, { useState, useEffect } from 'react';
import TaskManager from './components/TaskManager';
import TimeVisualization from './components/TimeVisualization';
import FocusTimer from './components/FocusTimer';
import HabitTracker from './components/HabitTracker';
import DataStatistics from './components/DataStatistics';
import { tasks } from './utils/taskData';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tasks' | 'time' | 'focus' | 'habits' | 'statistics'>('tasks');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [energyLevel, setEnergyLevel] = useState<number>(70);
  const [recommendedTasks, setRecommendedTasks] = useState<Array<{id: string, title: string, difficulty: string, category: string}>>([]);
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState<boolean>(false);

  // 模拟任务数据
  // 使用从taskData.ts导入的任务数据
  const mockTasks = tasks.map(task => ({
    id: task.id,
    title: task.title,
    difficulty: task.difficulty,
    category: task.category
  }));

  // 检测系统时间，自动切换日/夜模式
  useEffect(() => {
    const checkTimeAndSetMode = () => {
      const now = new Date();
      const hour = now.getHours();
      // 夜间模式：20:00 - 06:00
      const shouldBeDark = hour >= 20 || hour < 6;
      setIsDarkMode(shouldBeDark);
    };

    // 初始检查
    checkTimeAndSetMode();

    // 每小时检查一次
    const interval = setInterval(checkTimeAndSetMode, 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  // 监听滚动事件，实现header的收起和展开
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;
    let scrollTimeout: NodeJS.Timeout | null = null;
    let currentDirection: 'up' | 'down' | null = null;
    let directionStableSince = Date.now();
    const STABLE_DURATION = 300; // 方向稳定300ms后才切换

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          const now = Date.now();
          
          // 确定滚动方向
          let newDirection: 'up' | 'down' | null = null;
          if (currentScrollY > lastScrollY + 5) {
            newDirection = 'down';
          } else if (currentScrollY < lastScrollY - 5) {
            newDirection = 'up';
          }
          
          // 如果方向改变，重置稳定时间
          if (newDirection !== currentDirection && newDirection !== null) {
            currentDirection = newDirection;
            directionStableSince = now;
          }
          
          // 检查方向是否稳定了足够长时间
          const directionStable = currentDirection !== null && (now - directionStableSince) >= STABLE_DURATION;
          
          if (directionStable) {
            // 清除之前的定时器
            if (scrollTimeout) {
              clearTimeout(scrollTimeout);
              scrollTimeout = null;
            }
            
            // 当向下滚动且滚动距离大于阈值时，收起header
            if (currentDirection === 'down' && currentScrollY > 50) {
              setIsHeaderCollapsed(true);
            } 
            // 当向上滚动时，展开header
            else if (currentDirection === 'up') {
              setIsHeaderCollapsed(false);
            }
          }
          
          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
    };
  }, []);

  // 精力指数恢复逻辑
  useEffect(() => {
    const recoveryInterval = isDarkMode ? 8 * 60 * 1000 : 5 * 60 * 1000;
    
    const energyRecovery = setInterval(() => {
      setEnergyLevel(prev => Math.min(100, prev + 1));
    }, recoveryInterval);

    return () => clearInterval(energyRecovery);
  }, [isDarkMode]);

  // 根据精力指数推荐任务
  useEffect(() => {
    let recommended: Array<{id: string, title: string, difficulty: string, category: string}> = [];
    
    if (energyLevel >= 80) {
      // 高精力：推荐高难度任务
      recommended = mockTasks.filter(task => task.difficulty === 'high' || task.difficulty === 'very-high');
    } else if (energyLevel >= 50) {
      // 中精力：推荐中等难度任务
      recommended = mockTasks.filter(task => task.difficulty === 'medium');
    } else {
      // 低精力：推荐低难度任务
      recommended = mockTasks.filter(task => task.difficulty === 'low');
    }
    
    // 限制推荐任务数量为3个
    setRecommendedTasks(recommended.slice(0, 3));
  }, [energyLevel]);

  // 手动调整精力指数
  const adjustEnergyLevel = (amount: number) => {
    setEnergyLevel(prev => Math.max(0, Math.min(100, prev + amount)));
  };

  // 手动切换日/夜模式
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };



  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <header className={`header ${isDarkMode ? 'dark-mode' : 'light-mode'}`} role="banner">
        {/* 展开状态时显示的部分 */}
        <div 
          className={`header-expanded ${isHeaderCollapsed ? 'collapsed' : ''}`}
          aria-hidden={isHeaderCollapsed}
        >
          <div className="header-content">
            <h1>Active</h1>
            <p className="slogan">让时间看得见，让专注有结果</p>
          </div>
          
          <div className="energy-section">
            <div className="energy-card">
              <h3>精力指数</h3>
              <div className="energy-level">
                <div className="energy-bar" role="progressbar" aria-valuenow={energyLevel} aria-valuemin={0} aria-valuemax={100}>
                  <div 
                    className="energy-fill" 
                    style={{ 
                      width: `${energyLevel}%`, 
                      backgroundColor: energyLevel >= 70 ? '#10b981' : energyLevel >= 40 ? '#f59e0b' : '#ef4444' 
                    }}
                  ></div>
                </div>
                <span className="energy-value">{energyLevel}%</span>
              </div>
              <div className="energy-controls">
                <button className="btn btn-success" onClick={() => adjustEnergyLevel(10)} aria-label="增加10点精力">+10</button>
                <button className="btn btn-error" onClick={() => adjustEnergyLevel(-10)} aria-label="减少10点精力">-10</button>
              </div>
            </div>
            
            <div className="recommended-tasks">
              <h4 className="recommended-tasks-header">推荐任务</h4>
              <div className="recommended-tasks-content">
                <ul className="task-list">
                  {recommendedTasks.length > 0 ? (
                    recommendedTasks.map(task => (
                      <li 
                        key={task.id} 
                        className="task-item"
                        onClick={() => {
                          setActiveTab('tasks');
                          // 滚动到任务管理模块
                          setTimeout(() => {
                            const taskElement = document.getElementById(`task-${task.id}`);
                            if (taskElement) {
                              taskElement.scrollIntoView({ behavior: 'smooth' });
                            }
                          }, 100);
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label={`跳转到任务: ${task.title}`}
                      >
                        <span className="task-title">{task.title}</span>
                        <span className={`difficulty-tag ${task.difficulty}`}>
                          {task.difficulty === 'very-high' ? '极高' : 
                           task.difficulty === 'high' ? '高' : 
                           task.difficulty === 'medium' ? '中' : 
                           task.difficulty === 'low' ? '低' : '极低'}
                        </span>
                      </li>
                    ))
                  ) : (
                    <li className="no-tasks">暂无推荐任务</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
          
          <button className={`btn ${isDarkMode ? 'btn-light' : 'btn-dark'}`} onClick={toggleDarkMode} aria-label={isDarkMode ? '切换到日间模式' : '切换到夜间模式'}>
            {isDarkMode ? '切换到日间模式' : '切换到夜间模式'}
          </button>
        </div>
        
        {/* 始终显示的部分（收起状态） */}
        <div className="header-minimal" aria-hidden={!isHeaderCollapsed}>
          <div className="header-content-minimal">
            <h1>Active</h1>
          </div>
          <div className="energy-section-minimal">
            <div className="energy-bar-minimal" role="progressbar" aria-valuenow={energyLevel} aria-valuemin={0} aria-valuemax={100} aria-label="精力指数">
              <div 
                className="energy-fill-minimal" 
                style={{ 
                  width: `${energyLevel}%`, 
                  backgroundColor: energyLevel >= 70 ? '#10b981' : energyLevel >= 40 ? '#f59e0b' : '#ef4444' 
                }}
              ></div>
            </div>
            <span className="energy-value-minimal">{energyLevel}%</span>
          </div>
          <button className={`btn ${isDarkMode ? 'btn-light' : 'btn-dark'} btn-minimal`} onClick={toggleDarkMode} aria-label={isDarkMode ? '切换到日间模式' : '切换到夜间模式'}>
            {isDarkMode ? '日' : '夜'}
          </button>
        </div>
      </header>
      
      <nav className="tabs">
        <button 
          className={`tab ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          任务管理
        </button>
        <button 
          className={`tab ${activeTab === 'time' ? 'active' : ''}`}
          onClick={() => setActiveTab('time')}
        >
          时间可视化
        </button>
        <button 
          className={`tab ${activeTab === 'focus' ? 'active' : ''}`}
          onClick={() => setActiveTab('focus')}
        >
          专注计时
        </button>
        <button 
          className={`tab ${activeTab === 'habits' ? 'active' : ''}`}
          onClick={() => setActiveTab('habits')}
        >
          习惯打卡
        </button>
        <button 
          className={`tab ${activeTab === 'statistics' ? 'active' : ''}`}
          onClick={() => setActiveTab('statistics')}
        >
          数据统计
        </button>
      </nav>
      
      <main className="content">
        {activeTab === 'tasks' && <TaskManager />}
        {activeTab === 'time' && <TimeVisualization />}
        {activeTab === 'focus' && <FocusTimer isDarkMode={isDarkMode} energyLevel={energyLevel} setEnergyLevel={setEnergyLevel} />}
        {activeTab === 'habits' && <HabitTracker />}
        {activeTab === 'statistics' && <DataStatistics />}
      </main>
      
      <style>{`
        /* 基础样式 */
        .app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          transition: all 0.3s ease;
        }
        
        /* 夜间模式 */
        .app.dark-mode {
          --bg-color: #1e1e2e;
          --card-bg: #2a2a3e;
          --text-primary: #e2e8f0;
          --text-secondary: #94a3b8;
          --border-color: #3f3f5a;
          --hover-color: #33334e;
          --primary-color: #6366f1;
          --secondary-color: #8b5cf6;
          --success-color: #10b981;
          --warning-color: #f59e0b;
          --error-color: #ef4444;
          background-color: var(--bg-color);
          color: var(--text-primary);
        }
        
        /* 日间模式 */
        .app.light-mode {
          --bg-color: #ffffff;
          --card-bg: #f8fafc;
          --text-primary: #1e293b;
          --text-secondary: #64748b;
          --border-color: #e2e8f0;
          --hover-color: #f1f5f9;
          --primary-color: #3b82f6;
          --secondary-color: #8b5cf6;
          --success-color: #10b981;
          --warning-color: #f59e0b;
          --error-color: #ef4444;
          background-color: var(--bg-color);
          color: var(--text-primary);
        }
        
        /* 头部样式 */
        .header {
          border-bottom: 1px solid var(--border-color);
          position: sticky;
          top: 0;
          z-index: 100;
          background-color: var(--card-bg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: box-shadow 0.25s ease;
        }
        
        .header:hover {
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .header.dark-mode {
          background-color: var(--card-bg);
        }
        
        .header.light-mode {
          background-color: var(--card-bg);
        }
        
        /* 始终显示的最小化部分 */
        .header-minimal {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 24px;
          min-height: 60px;
          max-height: 60px;
          opacity: 0;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          background-color: var(--card-bg);
          pointer-events: none;
        }
        
        /* 当header收起时，显示最小化部分 */
        .header-expanded.collapsed + .header-minimal {
          opacity: 1;
          pointer-events: auto;
        }
        
        .header-content-minimal h1 {
          font-size: 24px;
          font-weight: 700;
          color: var(--primary-color);
          margin: 0;
        }
        
        .energy-section-minimal {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .energy-bar-minimal {
          width: 100px;
          height: 8px;
          background-color: var(--border-color);
          border-radius: 4px;
          overflow: hidden;
        }
        
        .energy-fill-minimal {
          height: 100%;
          transition: width 0.3s ease;
          border-radius: 4px;
        }
        
        .energy-value-minimal {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          min-width: 40px;
        }
        
        .btn-minimal {
          padding: 6px 12px;
          font-size: 12px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        /* 展开部分 */
        .header-expanded {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: nowrap;
          gap: 16px;
          padding: 16px;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          max-height: 180px;
          overflow: hidden;
          opacity: 1;
          transform: translateY(0);
        }
        
        /* 收起状态 */
        .header-expanded.collapsed {
          max-height: 0;
          padding: 0 16px;
          opacity: 0;
          transform: translateY(-20px);
          overflow: hidden;
        }
        
        .header-content {
          flex: 0 0 auto;
          text-align: left;
          min-width: 180px;
        }
        
        .header-content h1 {
          margin: 0;
          font-size: 24px;
        }
        
        .slogan {
          font-size: 14px;
          color: var(--text-secondary);
          margin: 4px 0 0;
        }
        
        /* 精力指数和推荐任务部分 */
        .energy-section {
          display: flex;
          gap: 12px;
          align-items: center;
          flex: 1 1 auto;
          min-width: 360px;
        }
        
        .energy-card {
          background-color: var(--hover-color);
          border-radius: 8px;
          padding: 10px;
          min-width: 140px;
        }
        
        .energy-card h3 {
          font-size: 12px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 6px;
        }
        
        .energy-level {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 6px;
        }
        
        .energy-bar {
          flex: 1;
          height: 6px;
          background-color: var(--border-color);
          border-radius: 3px;
          overflow: hidden;
        }
        
        .energy-fill {
          height: 100%;
          transition: width 0.3s ease;
          border-radius: 3px;
        }
        
        .energy-value {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-primary);
          min-width: 28px;
          text-align: right;
        }
        
        .energy-controls {
          display: flex;
          gap: 3px;
        }
        
        .energy-controls .btn {
          padding: 3px 6px;
          font-size: 11px;
        }
        
        .recommended-tasks {
          background-color: var(--hover-color);
          border-radius: 8px;
          min-width: 180px;
          max-width: 240px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        
        .recommended-tasks-header {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-primary);
          margin: 0;
          padding: 8px;
          border-bottom: 1px solid var(--border-color);
          background-color: var(--hover-color);
          flex-shrink: 0;
        }
        
        .recommended-tasks-content {
          flex: 1;
          padding: 0 8px 8px;
          max-height: 80px;
          overflow-y: auto;
        }
        
        .task-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .task-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 6px 8px;
          border-radius: 4px;
          margin-bottom: 6px;
          background-color: var(--card-bg);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .task-item:last-child {
          margin-bottom: 0;
        }
        
        .task-item:hover {
          background-color: var(--border-color);
          transform: translateY(-1px);
        }
        
        .task-title {
          font-size: 12px;
          color: var(--text-primary);
          flex: 1;
          margin-right: 8px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        
        .difficulty-tag {
          padding: 2px 8px;
          border-radius: 10px;
          font-size: 10px;
          font-weight: 500;
          flex-shrink: 0;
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
        
        .no-tasks {
          font-size: 14px;
          color: var(--text-secondary);
          text-align: center;
          padding: 16px 0;
        }
        
        /* 按钮样式 */
        .btn {
          padding: 8px 16px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .btn-light {
          background-color: #f8fafc;
          color: #1e293b;
        }
        
        .btn-light:hover {
          background-color: #e2e8f0;
        }
        
        .btn-dark {
          background-color: #1e293b;
          color: #f8fafc;
        }
        
        .btn-dark:hover {
          background-color: #334155;
        }
        
        .btn-success {
          background-color: var(--success-color);
          color: white;
        }
        
        .btn-success:hover {
          background-color: #059669;
        }
        
        .btn-error {
          background-color: var(--error-color);
          color: white;
        }
        
        .btn-error:hover {
          background-color: #dc2626;
        }
        
        /* 标签页样式 */
        .tabs {
          display: flex;
          border-bottom: 1px solid var(--border-color);
          overflow-x: auto;
          transition: all 0.3s ease;
        }
        
        .tabs.dark-mode {
          background-color: var(--card-bg);
        }
        
        .tabs.light-mode {
          background-color: var(--card-bg);
        }
        
        .tab {
          padding: 16px 24px;
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        
        .tab:hover {
          color: var(--text-primary);
          background-color: var(--hover-color);
        }
        
        .tab.active {
          color: var(--primary-color);
          border-bottom: 2px solid var(--primary-color);
        }
        
        .content {
          flex: 1;
          padding: 24px;
          overflow-y: auto;
          transition: all 0.3s ease;
        }
        
        /* 响应式设计 */
        @media (max-width: 1024px) {
          .header-expanded {
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
            max-height: 250px;
          }
          
          .energy-section {
            flex-direction: column;
            width: 100%;
            min-width: auto;
          }
          
          .energy-card,
          .recommended-tasks {
            width: 100%;
            min-width: auto;
            max-width: none;
          }
        }
        
        @media (max-width: 768px) {
          .header {
            padding: 0;
          }
          
          .header-expanded {
            padding: 12px;
            max-height: 220px;
          }
          
          .header-expanded.collapsed {
            padding: 0 12px;
          }
          
          .header-content {
            text-align: center;
            width: 100%;
            min-width: auto;
          }
          
          .header h1 {
            font-size: 20px;
          }
          
          .slogan {
            font-size: 12px;
          }
          
          .energy-section {
            flex-direction: column;
            width: 100%;
            min-width: auto;
          }
          
          .energy-card,
          .recommended-tasks {
            width: 100%;
            min-width: auto;
            max-width: none;
          }
          
          .recommended-tasks-content {
            max-height: 70px;
          }
          
          .tab {
            padding: 12px 12px;
            font-size: 12px;
          }
          
          .content {
            padding: 16px;
          }
          
          .header-minimal {
            padding: 12px 16px;
          }
        }
        
        /* 性能优化：使用will-change提示浏览器哪些属性会变化 */
        .header-expanded,
        .header-minimal,
        .toggle-icon {
          will-change: transform, opacity, max-height;
        }
        
        /* 确保动画在GPU上执行，提升性能 */
        .header-expanded,
        .header-minimal {
          backface-visibility: hidden;
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
};

export default App;