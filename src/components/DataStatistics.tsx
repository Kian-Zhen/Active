import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

interface WeeklyData {
  week: string;
  tasksCompleted: number;
  focusHours: number;
  habitStreak: number;
}

const DataStatistics: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');

  // 模拟周数据
  const weeklyData: WeeklyData[] = [
    { week: '第1周', tasksCompleted: 12, focusHours: 18, habitStreak: 5 },
    { week: '第2周', tasksCompleted: 15, focusHours: 22, habitStreak: 7 },
    { week: '第3周', tasksCompleted: 10, focusHours: 15, habitStreak: 4 },
    { week: '第4周', tasksCompleted: 18, focusHours: 25, habitStreak: 6 },
  ];

  // 模拟月数据
  const monthlyData: WeeklyData[] = [
    { week: '1月', tasksCompleted: 45, focusHours: 60, habitStreak: 20 },
    { week: '2月', tasksCompleted: 50, focusHours: 70, habitStreak: 25 },
    { week: '3月', tasksCompleted: 40, focusHours: 55, habitStreak: 18 },
    { week: '4月', tasksCompleted: 55, focusHours: 75, habitStreak: 28 },
  ];

  const currentData = timeRange === 'week' ? weeklyData : monthlyData;

  // 计算统计数据
  const totalTasks = currentData.reduce((sum, item) => sum + item.tasksCompleted, 0);
  const totalFocusHours = currentData.reduce((sum, item) => sum + item.focusHours, 0);
  const averageStreak = Math.round(currentData.reduce((sum, item) => sum + item.habitStreak, 0) / currentData.length);

  return (
    <div className="data-statistics">
      <div className="data-statistics-header">
        <h2>数据统计</h2>
        <div className="time-range-selector">
          <button 
            className={`btn ${timeRange === 'week' ? 'active' : ''}`}
            onClick={() => setTimeRange('week')}
          >
            周统计
          </button>
          <button 
            className={`btn ${timeRange === 'month' ? 'active' : ''}`}
            onClick={() => setTimeRange('month')}
          >
            月统计
          </button>
        </div>
      </div>

      <div className="stats-overview card">
        <h3>概览</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-value">{totalTasks}</span>
            <span className="stat-label">完成任务数</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{totalFocusHours}</span>
            <span className="stat-label">专注小时</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{averageStreak}</span>
            <span className="stat-label">平均习惯 streak</span>
          </div>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-card card">
          <h3>任务完成情况</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={currentData}>
              <CartesianGrid strokeDasharray="3 3" stroke={"var(--border-color)"} />
              <XAxis dataKey="week" stroke={"var(--text-secondary)"} />
              <YAxis stroke={"var(--text-secondary)"} />
              <Tooltip />
              <Legend />
              <Bar dataKey="tasksCompleted" name="完成任务数" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card card">
          <h3>专注时长趋势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={currentData}>
              <CartesianGrid strokeDasharray="3 3" stroke={"var(--border-color)"} />
              <XAxis dataKey="week" stroke={"var(--text-secondary)"} />
              <YAxis stroke={"var(--text-secondary)"} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="focusHours" name="专注小时" stroke="#8b5cf6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card card">
          <h3>习惯养成进度</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={currentData}>
              <CartesianGrid strokeDasharray="3 3" stroke={"var(--border-color)"} />
              <XAxis dataKey="week" stroke={"var(--text-secondary)"} />
              <YAxis stroke={"var(--text-secondary)"} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="habitStreak" name="习惯 streak" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="insights-card card">
        <h3>数据洞察</h3>
        <ul>
          <li>您的任务完成率呈上升趋势，继续保持！</li>
          <li>专注时长比上周增加了 20%，效果显著。</li>
          <li>习惯养成方面，连续打卡天数有所波动，建议保持稳定。</li>
          <li>建议在高精力时段安排重要任务，提高效率。</li>
        </ul>
      </div>

      <style>{`
        .data-statistics {
          max-width: 1000px;
          margin: 0 auto;
        }
        
        .data-statistics-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        
        .data-statistics-header h2 {
          font-size: 24px;
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .time-range-selector {
          display: flex;
          gap: 8px;
        }
        
        .time-range-selector .btn {
          padding: 6px 12px;
          font-size: 14px;
        }
        
        .time-range-selector .btn.active {
          background-color: var(--primary-color);
          color: white;
        }
        
        .stats-overview {
          margin-bottom: 24px;
        }
        
        .stats-overview h3 {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        
        .stat-item {
          text-align: center;
          padding: 16px;
          background-color: var(--hover-color);
          border-radius: 8px;
        }
        
        .stat-value {
          display: block;
          font-size: 24px;
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: 8px;
        }
        
        .stat-label {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .charts-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 24px;
        }
        
        .chart-card {
          padding: 20px;
        }
        
        .chart-card h3 {
          font-size: 16px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        
        .insights-card {
          margin-top: 24px;
        }
        
        .insights-card h3 {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        
        .insights-card ul {
          list-style-type: disc;
          padding-left: 24px;
        }
        
        .insights-card li {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 8px;
        }
        
        @media (max-width: 768px) {
          .data-statistics-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .charts-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default DataStatistics;