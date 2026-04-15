import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line } from 'recharts';

interface TimeData {
  name: string;
  value: number;
  color: string;
}

interface DailyTimeData {
  day: string;
  focus: number;
  work: number;
  break: number;
  other: number;
}

interface HourlyData {
  hour: string;
  activity: string;
  duration: number;
  energy: number;
}

const TimeVisualization: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'day' | 'week'>('day');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // 模拟当日时间分配数据
  const dailyTimeData: TimeData[] = [
    { name: '专注工作', value: 4, color: '#6366f1' },
    { name: '学习', value: 3, color: '#8b5cf6' },
    { name: '休息', value: 2, color: '#10b981' },
    { name: '其他', value: 1, color: '#94a3b8' },
  ];

  // 模拟本周时间分配数据
  const weeklyTimeData: DailyTimeData[] = [
    { day: '周一', focus: 4, work: 3, break: 2, other: 1 },
    { day: '周二', focus: 5, work: 2, break: 2, other: 1 },
    { day: '周三', focus: 3, work: 4, break: 2, other: 1 },
    { day: '周四', focus: 6, work: 2, break: 1, other: 1 },
    { day: '周五', focus: 4, work: 3, break: 2, other: 1 },
    { day: '周六', focus: 2, work: 1, break: 4, other: 3 },
    { day: '周日', focus: 1, work: 0, break: 5, other: 4 },
  ];

  // 模拟每小时状态数据
  const generateHourlyData = (): HourlyData[] => {
    const activities = ['专注工作', '学习', '休息', '其他'];
    const hourlyData: HourlyData[] = [];
    
    for (let i = 0; i < 24; i++) {
      const hour = i.toString().padStart(2, '0') + ':00';
      const activity = activities[Math.floor(Math.random() * activities.length)];
      const duration = Math.floor(Math.random() * 60) + 1;
      const energy = Math.floor(Math.random() * 100) + 1;
      
      hourlyData.push({
        hour,
        activity,
        duration,
        energy,
      });
    }
    
    return hourlyData;
  };

  const hourlyData = generateHourlyData();



  return (
    <div className="time-visualization">
      <div className="time-visualization-header">
        <h2>时间可视化</h2>
        <div className="time-range-selector">
          <button 
            className={`btn ${timeRange === 'day' ? 'active' : ''}`}
            onClick={() => setTimeRange('day')}
          >
            今日
          </button>
          <button 
            className={`btn ${timeRange === 'week' ? 'active' : ''}`}
            onClick={() => setTimeRange('week')}
          >
            本周
          </button>
        </div>
      </div>

      <div className="time-chart card">
        {timeRange === 'day' ? (
          <div className="pie-chart-container">
            <h3>今日时间分配</h3>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={dailyTimeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {dailyTimeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} 小时`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="time-summary">
              <p>总时间: {dailyTimeData.reduce((sum, item) => sum + item.value, 0)} 小时</p>
              <p>专注时间: {dailyTimeData.find(item => item.name === '专注工作')?.value || 0} 小时</p>
              <p>学习时间: {dailyTimeData.find(item => item.name === '学习')?.value || 0} 小时</p>
            </div>
          </div>
        ) : (
          <div className="bar-chart-container">
            <h3>本周时间分配</h3>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={weeklyTimeData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={"var(--border-color)"} />
                  <XAxis dataKey="day" stroke={"var(--text-secondary)"} />
                  <YAxis stroke={"var(--text-secondary)"} />
                  <Tooltip formatter={(value) => `${value} 小时`} />
                  <Legend />
                  <Bar dataKey="focus" name="专注" fill="#6366f1" />
                  <Bar dataKey="work" name="工作" fill="#8b5cf6" />
                  <Bar dataKey="break" name="休息" fill="#10b981" />
                  <Bar dataKey="other" name="其他" fill="#94a3b8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="time-summary">
              <p>本周总专注时间: {weeklyTimeData.reduce((sum, item) => sum + item.focus, 0)} 小时</p>
              <p>本周总工作时间: {weeklyTimeData.reduce((sum, item) => sum + item.work, 0)} 小时</p>
              <p>本周总休息时间: {weeklyTimeData.reduce((sum, item) => sum + item.break, 0)} 小时</p>
            </div>
          </div>
        )}
      </div>

      <div className="hourly-status card">
        <h3>每小时状态查询</h3>
        <div className="date-selector">
          <input
            type="date"
            className="input"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
        <div className="hourly-chart">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={"var(--border-color)"} />
              <XAxis dataKey="hour" stroke={"var(--text-secondary)"} />
              <YAxis yAxisId="left" stroke={"var(--text-secondary)"} />
              <YAxis yAxisId="right" orientation="right" stroke={"var(--text-secondary)"} />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="duration" name="活动时长(分钟)" stroke="#6366f1" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="energy" name="精力指数" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="hourly-table">
          <table>
            <thead>
              <tr>
                <th>时间</th>
                <th>活动</th>
                <th>时长(分钟)</th>
                <th>精力指数</th>
              </tr>
            </thead>
            <tbody>
              {hourlyData.slice(0, 12).map((item, index) => (
                <tr key={index}>
                  <td>{item.hour}</td>
                  <td>{item.activity}</td>
                  <td>{item.duration}</td>
                  <td>{item.energy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="time-recommendations card">
        <h3>时间使用建议</h3>
        <ul>
          <li>建议增加专注时间，提高工作效率</li>
          <li>合理安排休息时间，避免 burnout</li>
          <li>周末可以适当减少工作时间，增加休闲时间</li>
        </ul>
      </div>

      <style>{`
        .time-visualization {
          max-width: 1000px;
          margin: 0 auto;
        }
        
        .time-visualization-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .time-visualization-header h2 {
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
        
        .time-chart {
          margin-bottom: 24px;
        }
        
        .pie-chart-container,
        .bar-chart-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .pie-chart-container h3,
        .bar-chart-container h3 {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
        }
        
        .chart-wrapper {
          height: 300px;
        }
        
        .time-summary {
          display: flex;
          justify-content: space-around;
          padding: 16px;
          background-color: var(--hover-color);
          border-radius: 8px;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .time-summary p {
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        .hourly-status {
          margin-bottom: 24px;
        }
        
        .hourly-status h3 {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        
        .date-selector {
          margin-bottom: 24px;
        }
        
        .hourly-chart {
          margin-bottom: 24px;
        }
        
        .hourly-table {
          overflow-x: auto;
        }
        
        .hourly-table table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .hourly-table th,
        .hourly-table td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid var(--border-color);
        }
        
        .hourly-table th {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          background-color: var(--hover-color);
        }
        
        .hourly-table td {
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        .hourly-table tr:hover {
          background-color: var(--hover-color);
        }
        
        .time-recommendations {
          margin-top: 24px;
        }
        
        .time-recommendations h3 {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        
        .time-recommendations ul {
          list-style-type: disc;
          padding-left: 24px;
        }
        
        .time-recommendations li {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 8px;
        }
        
        @media (max-width: 768px) {
          .time-visualization-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          
          .time-summary {
            flex-direction: column;
            gap: 8px;
          }
          
          .hourly-table {
            font-size: 12px;
          }
          
          .hourly-table th,
          .hourly-table td {
            padding: 8px;
          }
        }
      `}</style>
    </div>
  );
};

export default TimeVisualization;