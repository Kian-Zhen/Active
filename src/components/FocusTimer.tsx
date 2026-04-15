import React, { useState, useEffect, useRef } from 'react';

interface FocusTimerProps {
  isDarkMode: boolean;
  energyLevel: number;
  setEnergyLevel: (level: number) => void;
}

const FocusTimer: React.FC<FocusTimerProps> = ({ isDarkMode, energyLevel, setEnergyLevel }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 默认25分钟
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [cycles, setCycles] = useState(0);
  const [customTime, setCustomTime] = useState(25);
  const [whiteNoise, setWhiteNoise] = useState<string>('none');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 白噪音选项
  const whiteNoiseOptions = [
    { value: 'none', label: '无' },
    { value: 'rain', label: '降雨声' },
    { value: 'forest', label: '森林声' },
    { value: 'fire', label: '燃烧声' },
  ];

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  // 处理白噪音播放
  useEffect(() => {
    // 停止当前播放的音频
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    // 如果选择了白噪音，创建并播放对应的音频
    if (whiteNoise !== 'none') {
      // 映射白噪音值到实际文件名
      const fileNameMap: Record<string, string> = {
        'rain': '降雨声',
        'forest': '森林声',
        'fire': '燃烧声'
      };
      
      const fileName = fileNameMap[whiteNoise] || whiteNoise;
      const audio = new Audio(`/sounds/${fileName}.mp3`);
      audio.loop = true;
      audio.volume = 0.5;
      audio.play().catch(e => console.error('播放音频失败:', e));
      audioRef.current = audio;
    }

    // 清理函数
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [whiteNoise]);

  const handleTimerComplete = () => {
    if (mode === 'focus') {
      // 完成专注时间，扣除精力指数
      // 夜间模式下扣除更多精力
      const energyDeduction = isDarkMode ? 15 : 10;
      setEnergyLevel(Math.max(0, energyLevel - energyDeduction));
      setMode('break');
      setTimeLeft(5 * 60); // 5分钟休息
      setCycles(prev => prev + 1);
    } else {
      setMode('focus');
      setTimeLeft(customTime * 60);
    }
  };

  // 手动调整精力指数
  const adjustEnergyLevel = (amount: number) => {
    setEnergyLevel(Math.max(0, Math.min(100, energyLevel + amount)));
  };

  const startTimer = () => {
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(customTime * 60);
    setMode('focus');
  };

  const handleCustomTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setCustomTime(value);
      if (!isRunning && mode === 'focus') {
        setTimeLeft(value * 60);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 根据精力指数获取任务建议
  const getTaskSuggestion = () => {
    if (energyLevel >= 80) {
      return '建议处理高难度、需要高度专注的任务';
    } else if (energyLevel >= 60) {
      return '建议处理中等难度的任务';
    } else if (energyLevel >= 40) {
      return '建议处理简单的任务或进行学习';
    } else {
      return '建议休息或进行轻松的活动';
    }
  };

  return (
    <div className="focus-timer">
      <div className="focus-timer-header">
        <h2>专注计时</h2>
      </div>

      <div className="energy-card card">
        <h3>精力指数</h3>
        <div className="energy-level">
          <div className="energy-bar">
            <div 
              className="energy-fill" 
              style={{ 
                width: `${energyLevel}%`,
                backgroundColor: energyLevel >= 60 ? '#10b981' : energyLevel >= 30 ? '#f59e0b' : '#ef4444'
              }}
            ></div>
          </div>
          <span className="energy-value">{energyLevel}%</span>
        </div>
        <div className="energy-controls">
          <button className="btn btn-success" onClick={() => adjustEnergyLevel(10)}>+10</button>
          <button className="btn btn-error" onClick={() => adjustEnergyLevel(-10)}>-10</button>
        </div>
        <div className="energy-suggestion">
          <p>{getTaskSuggestion()}</p>
        </div>
      </div>

      <div className="timer-card card">
        <div className="timer-display">
          <h3>{mode === 'focus' ? '专注时间' : '休息时间'}</h3>
          <div className="time-display">{formatTime(timeLeft)}</div>
          <div className="cycles-info">
            已完成: {cycles} 个番茄
          </div>
        </div>

        <div className="timer-controls">
          {!isRunning ? (
            <button className="btn btn-primary" onClick={startTimer}>
              开始
            </button>
          ) : (
            <button className="btn btn-warning" onClick={pauseTimer}>
              暂停
            </button>
          )}
          <button className="btn btn-error" onClick={resetTimer}>
            重置
          </button>
        </div>
      </div>

      <div className="timer-settings card">
        <h3>设置</h3>
        <div className="setting-item">
          <label>专注时长 (分钟):</label>
          <input
            type="number"
            className="input"
            min="1"
            max="120"
            value={customTime}
            onChange={handleCustomTimeChange}
            disabled={isRunning}
          />
        </div>
        <div className="setting-item">
          <label>白噪音:</label>
          <select
            className="input"
            value={whiteNoise}
            onChange={(e) => setWhiteNoise(e.target.value)}
          >
            {whiteNoiseOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="focus-stats card">
        <h3>专注统计</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-value">{cycles}</span>
            <span className="stat-label">今日番茄数</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{cycles * 25}</span>
            <span className="stat-label">专注分钟</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{cycles * 5}</span>
            <span className="stat-label">休息分钟</span>
          </div>
        </div>
      </div>

      <style>{`
        .focus-timer {
          max-width: 600px;
          margin: 0 auto;
        }
        
        .focus-timer-header {
          margin-bottom: 24px;
        }
        
        .focus-timer-header h2 {
          font-size: 24px;
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .energy-card {
          margin-bottom: 24px;
          padding: 20px;
        }
        
        .energy-card h3 {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        
        .energy-level {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 16px;
        }
        
        .energy-bar {
          flex: 1;
          height: 20px;
          background-color: var(--hover-color);
          border-radius: 10px;
          overflow: hidden;
        }
        
        .energy-fill {
          height: 100%;
          transition: width 0.3s ease;
        }
        
        .energy-value {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          min-width: 60px;
        }
        
        .energy-controls {
          display: flex;
          gap: 12px;
          margin-bottom: 16px;
        }
        
        .energy-suggestion {
          padding: 12px;
          background-color: var(--hover-color);
          border-radius: 8px;
        }
        
        .energy-suggestion p {
          font-size: 14px;
          color: var(--text-secondary);
          margin: 0;
        }
        
        .timer-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 32px;
          margin-bottom: 24px;
        }
        
        .timer-display {
          text-align: center;
          margin-bottom: 32px;
        }
        
        .timer-display h3 {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 16px;
        }
        
        .time-display {
          font-size: 72px;
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: 16px;
        }
        
        .cycles-info {
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        .timer-controls {
          display: flex;
          gap: 16px;
        }
        
        .timer-controls .btn {
          padding: 12px 24px;
          font-size: 16px;
        }
        
        .timer-settings {
          margin-bottom: 24px;
        }
        
        .timer-settings h3 {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
        
        .setting-item {
          display: flex;
          align-items: center;
          margin-bottom: 12px;
        }
        
        .setting-item label {
          width: 120px;
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        .setting-item input,
        .setting-item select {
          flex: 1;
        }
        
        .focus-stats {
          margin-top: 24px;
        }
        
        .focus-stats h3 {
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
        
        @media (max-width: 768px) {
          .time-display {
            font-size: 48px;
          }
          
          .timer-card {
            padding: 24px;
          }
          
          .timer-controls {
            flex-direction: column;
            width: 100%;
          }
          
          .timer-controls .btn {
            width: 100%;
          }
          
          .setting-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
          
          .setting-item label {
            width: 100%;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .energy-level {
            flex-direction: column;
            align-items: stretch;
            gap: 8px;
          }
          
          .energy-value {
            text-align: center;
          }
          
          .energy-controls {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default FocusTimer;