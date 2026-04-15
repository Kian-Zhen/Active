import React, { useState, useEffect } from 'react';

interface Habit {
  id: string;
  name: string;
  streak: number;
  lastChecked: string | null;
  color: string;
  category: 'health' | 'study' | 'life';
  checkins: string[]; // 打卡日期数组
  completionRate: {
    daily: number;
    weekly: number;
    monthly: number;
  };
}

const HabitTracker: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabit, setNewHabit] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState<'health' | 'study' | 'life'>('health');
  const [isAddingHabit, setIsAddingHabit] = useState(false);
  const [filterCategory, setFilterCategory] = useState<'all' | 'health' | 'study' | 'life'>('all');

  // 直接嵌入模拟习惯数据
  useEffect(() => {
    // 模拟习惯数据
    const mockHabits: Habit[] = [
      {
        id: '1',
        name: '每日晨跑',
        streak: 5,
        lastChecked: new Date().toDateString(),
        color: '#6366f1',
        category: 'health',
        checkins: [
          new Date().toDateString(),
          new Date(Date.now() - 86400000).toDateString(),
          new Date(Date.now() - 172800000).toDateString(),
          new Date(Date.now() - 259200000).toDateString(),
          new Date(Date.now() - 345600000).toDateString()
        ],
        completionRate: {
          daily: 85.7,
          weekly: 71.4,
          monthly: 66.7
        }
      },
      {
        id: '2',
        name: '阅读',
        streak: 3,
        lastChecked: new Date().toDateString(),
        color: '#8b5cf6',
        category: 'study',
        checkins: [
          new Date().toDateString(),
          new Date(Date.now() - 86400000).toDateString(),
          new Date(Date.now() - 172800000).toDateString()
        ],
        completionRate: {
          daily: 60.0,
          weekly: 42.9,
          monthly: 33.3
        }
      },
      {
        id: '3',
        name: '早起',
        streak: 7,
        lastChecked: new Date().toDateString(),
        color: '#10b981',
        category: 'life',
        checkins: [
          new Date().toDateString(),
          new Date(Date.now() - 86400000).toDateString(),
          new Date(Date.now() - 172800000).toDateString(),
          new Date(Date.now() - 259200000).toDateString(),
          new Date(Date.now() - 345600000).toDateString(),
          new Date(Date.now() - 432000000).toDateString(),
          new Date(Date.now() - 518400000).toDateString()
        ],
        completionRate: {
          daily: 100.0,
          weekly: 100.0,
          monthly: 73.3
        }
      },
      {
        id: '4',
        name: '健康饮食',
        streak: 2,
        lastChecked: new Date(Date.now() - 86400000).toDateString(),
        color: '#f59e0b',
        category: 'health',
        checkins: [
          new Date(Date.now() - 86400000).toDateString(),
          new Date(Date.now() - 172800000).toDateString()
        ],
        completionRate: {
          daily: 40.0,
          weekly: 28.6,
          monthly: 26.7
        }
      },
      {
        id: '5',
        name: '学习编程',
        streak: 4,
        lastChecked: new Date().toDateString(),
        color: '#ef4444',
        category: 'study',
        checkins: [
          new Date().toDateString(),
          new Date(Date.now() - 86400000).toDateString(),
          new Date(Date.now() - 172800000).toDateString(),
          new Date(Date.now() - 259200000).toDateString()
        ],
        completionRate: {
          daily: 71.4,
          weekly: 57.1,
          monthly: 40.0
        }
      }
    ];
    setHabits(mockHabits);
  }, []);

  // 生成随机颜色
  const generateRandomColor = () => {
    const colors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const handleAddHabit = () => {
    if (newHabit.trim()) {
      const habit: Habit = {
        id: Date.now().toString(),
        name: newHabit.trim(),
        streak: 0,
        lastChecked: null,
        color: generateRandomColor(),
        category: newHabitCategory,
        checkins: [],
        completionRate: {
          daily: 0,
          weekly: 0,
          monthly: 0,
        },
      };
      setHabits([...habits, habit]);
      setNewHabit('');
      setNewHabitCategory('health');
      setIsAddingHabit(false);
    }
  };

  const handleToggleHabit = (id: string) => {
    const today = new Date().toDateString();
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        let newCheckins: string[];
        let newStreak: number;
        let newLastChecked: string | null;

        if (habit.lastChecked === today) {
          // 取消打卡
          newCheckins = habit.checkins.filter(date => date !== today);
          newLastChecked = newCheckins.length > 0 ? newCheckins[newCheckins.length - 1] : null;
        } else {
          // 打卡
          newCheckins = [...habit.checkins, today];
          newLastChecked = today;
        }

        // 计算连续打卡天数
        newStreak = 0;
        let currentDate = new Date();
        while (newCheckins.includes(currentDate.toDateString())) {
          newStreak++;
          currentDate.setDate(currentDate.getDate() - 1);
        }

        // 计算完成率
        const days = 90; // 计算90天内的完成率
        const dailyRate = (newCheckins.length / days) * 100;
        
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        const weeklyCheckins = newCheckins.filter(date => new Date(date) >= weekAgo);
        const weeklyRate = (weeklyCheckins.length / 7) * 100;
        
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        const monthlyCheckins = newCheckins.filter(date => new Date(date) >= monthAgo);
        const monthlyRate = (monthlyCheckins.length / 30) * 100;

        return {
          ...habit,
          streak: newStreak,
          lastChecked: newLastChecked,
          checkins: newCheckins,
          completionRate: {
            daily: parseFloat(dailyRate.toFixed(1)),
            weekly: parseFloat(weeklyRate.toFixed(1)),
            monthly: parseFloat(monthlyRate.toFixed(1)),
          },
        };
      }
      return habit;
    }));
  };

  const handleDeleteHabit = (id: string) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  const isTodayChecked = (lastChecked: string | null) => {
    return lastChecked === new Date().toDateString();
  };

  // 过滤习惯
  const filteredHabits = filterCategory === 'all' 
    ? habits 
    : habits.filter(habit => habit.category === filterCategory);

  return (
    <div className="habit-tracker">
      <div className="habit-tracker-header">
        <h2>习惯打卡</h2>
        <div className="header-controls">
          <select
            className="input"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as 'all' | 'health' | 'study' | 'life')}
          >
            <option value="all">所有类别</option>
            <option value="health">健康</option>
            <option value="study">学习</option>
            <option value="life">生活</option>
          </select>
          <button className="btn btn-primary" onClick={() => setIsAddingHabit(!isAddingHabit)}>
            {isAddingHabit ? '取消' : '添加习惯'}
          </button>
        </div>
      </div>

      {isAddingHabit && (
        <div className="add-habit-form card">
          <input
            type="text"
            className="input"
            placeholder="习惯名称"
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
          />
          <select
            className="input"
            value={newHabitCategory}
            onChange={(e) => setNewHabitCategory(e.target.value as 'health' | 'study' | 'life')}
          >
            <option value="health">健康</option>
            <option value="study">学习</option>
            <option value="life">生活</option>
          </select>
          <div className="habit-actions">
            <button className="btn btn-primary" onClick={handleAddHabit}>保存习惯</button>
            <button className="btn" onClick={() => setIsAddingHabit(false)}>取消</button>
          </div>
        </div>
      )}

      <div className="habits-grid">
        {filteredHabits.map(habit => (
          <div key={habit.id} className="habit-card card">
            <div className="habit-header" style={{ borderLeftColor: habit.color }}>
              <div className="habit-title-container">
                <h3>{habit.name}</h3>
                <span className={`category-tag ${habit.category}`}>
                  {habit.category === 'health' ? '健康' : habit.category === 'study' ? '学习' : '生活'}
                </span>
              </div>
            </div>
            <div className="habit-streak">
              <span className="streak-number">{habit.streak}</span>
              <span className="streak-label">天连续</span>
            </div>
            <div className="habit-stats">
              <div className="stat-item">
                <span className="stat-label">日完成率</span>
                <span className="stat-value">{habit.completionRate.daily}%</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">周完成率</span>
                <span className="stat-value">{habit.completionRate.weekly}%</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">月完成率</span>
                <span className="stat-value">{habit.completionRate.monthly}%</span>
              </div>
            </div>
            <button 
              className={`btn ${isTodayChecked(habit.lastChecked) ? 'btn-success' : 'btn-primary'}`}
              onClick={() => handleToggleHabit(habit.id)}
            >
              {isTodayChecked(habit.lastChecked) ? '已打卡' : '打卡'}
            </button>
            <button className="btn btn-error" onClick={() => handleDeleteHabit(habit.id)}>
              删除
            </button>
          </div>
        ))}
      </div>

      {filteredHabits.length === 0 && (
        <div className="empty-state card">
          <p>没有找到相关习惯，尝试添加新习惯或更改筛选条件！</p>
        </div>
      )}

      <style>{`
        .habit-tracker {
          max-width: 1000px;
          margin: 0 auto;
        }
        
        .habit-tracker-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .habit-tracker-header h2 {
          font-size: 24px;
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .header-controls {
          display: flex;
          gap: 12px;
          align-items: center;
          flex-wrap: wrap;
        }
        
        .add-habit-form {
          margin-bottom: 24px;
        }
        
        .add-habit-form input,
        .add-habit-form select {
          width: 100%;
          margin-bottom: 12px;
        }
        
        .habit-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
        }
        
        .habits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
        }
        
        .habit-card {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 20px;
          transition: all 0.2s ease;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .habit-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }
        
        .habit-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding-left: 12px;
          border-left: 4px solid;
        }
        
        .habit-title-container {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        
        .habit-header h3 {
          font-size: 16px;
          font-weight: 500;
          color: var(--text-primary);
          margin: 0;
          word-break: break-word;
          flex: 1;
        }
        
        .category-tag {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .category-tag.health {
          background-color: rgba(245, 158, 11, 0.2);
          color: var(--warning-color);
        }
        
        .category-tag.study {
          background-color: rgba(139, 92, 246, 0.2);
          color: var(--secondary-color);
        }
        
        .category-tag.life {
          background-color: rgba(16, 185, 129, 0.2);
          color: var(--success-color);
        }
        
        .habit-streak {
          text-align: center;
          padding: 12px;
          background-color: var(--hover-color);
          border-radius: 8px;
        }
        
        .streak-number {
          display: block;
          font-size: 32px;
          font-weight: 700;
          color: var(--primary-color);
        }
        
        .streak-label {
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        .habit-stats {
          display: flex;
          justify-content: space-between;
          padding: 12px;
          background-color: var(--hover-color);
          border-radius: 8px;
        }
        
        .stat-item {
          text-align: center;
          flex: 1;
        }
        
        .stat-label {
          display: block;
          font-size: 12px;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }
        
        .stat-value {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
        }
        
        .habit-card button {
          width: 100%;
          padding: 10px;
          font-weight: 500;
          transition: all 0.2s ease;
        }
        
        .habit-card button:hover {
          transform: translateY(-1px);
        }
        
        .empty-state {
          text-align: center;
          padding: 48px 24px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .empty-state p {
          font-size: 16px;
          color: var(--text-secondary);
        }
        
        /* 响应式设计优化 */
        @media (max-width: 1024px) {
          .habits-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          }
        }
        
        @media (max-width: 768px) {
          .habit-tracker {
            padding: 0 12px;
          }
          
          .habit-tracker-header {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .header-controls {
            width: 100%;
            flex-direction: column;
            align-items: stretch;
          }
          
          .habits-grid {
            grid-template-columns: 1fr;
          }
          
          .habit-actions {
            flex-direction: column;
          }
          
          .habit-stats {
            flex-direction: column;
            gap: 8px;
          }
          
          .stat-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            text-align: left;
          }
          
          .stat-value {
            font-weight: 600;
          }
        }
        
        @media (max-width: 480px) {
          .habit-card {
            padding: 16px;
          }
          
          .habit-header h3 {
            font-size: 15px;
          }
          
          .streak-number {
            font-size: 28px;
          }
          
          .empty-state {
            padding: 32px 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default HabitTracker;