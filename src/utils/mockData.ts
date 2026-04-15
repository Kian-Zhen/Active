// 模拟数据生成工具
import { saveData, getData } from './storage';

// 任务类型定义
export interface Task {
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

// 习惯类型定义
export interface Habit {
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

// 生成随机日期
const getRandomDate = (start: Date, end: Date): Date => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

// 生成随机字符串


// 任务标题库
const taskTitles = {
  work: [
    '完成项目提案', '参加团队会议', '编写代码文档', '修复bug', '进行代码审查',
    '准备演示文稿', '与客户沟通', '制定项目计划', '更新项目进度', '研究新技术'
  ],
  study: [
    '阅读技术书籍', '学习编程语言', '完成在线课程', '准备考试', '做练习题',
    '参加研讨会', '撰写学习笔记', '研究学术论文', '学习新框架', '复习知识点'
  ],
  life: [
    '购买日用品', '打扫房间', '准备饭菜', '洗衣服', '整理文件',
    '预约医生', '缴纳账单', '计划周末活动', '联系朋友', '购买礼物'
  ],
  health: [
    '晨跑', '做瑜伽', '冥想', '健康饮食', '充足睡眠',
    '体检', '看牙医', '多喝水', '伸展运动', '减少屏幕时间'
  ]
};

// 任务描述库
const taskDescriptions = [
  '请在规定时间内完成此项任务，确保质量和准确性。',
  '需要与团队成员协作完成，注意沟通和协调。',
  '这项任务需要专注和耐心，建议在精力充沛时完成。',
  '请参考相关文档和示例，确保符合要求。',
  '完成后请提交审核，并记录相关过程和结果。',
  '注意 deadline，合理安排时间，避免拖延。',
  '需要使用特定工具和技术，确保熟悉相关操作。',
  '请保持工作环境整洁，提高工作效率。',
  '遇到问题请及时反馈，寻求帮助。',
  '完成后请进行自我检查，确保没有遗漏。'
];

// 标签库
const tags = [
  '紧急', '重要', '会议', '学习', '工作', '生活', '健康', '个人', '团队',
  '项目', '计划', '回顾', '创意', '研究', '文档', '代码', '设计', '测试',
  '部署', '维护'
];

// 子类别库
const subcategories = {
  work: ['开发', '设计', '测试', '文档', '会议', '管理', '客户沟通'],
  study: ['编程', '语言', '数学', '科学', '人文', '艺术', '技能培训'],
  life: ['家务', '购物', '社交', '娱乐', '理财', '规划', '维修'],
  health: ['运动', '饮食', '睡眠', '心理', '体检', '保健', '休息']
};

// 生成任务模拟数据
export const generateMockTasks = (count: number = 150): Task[] => {
  const tasks: Task[] = [];
  const now = new Date();
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 6, now.getDate());
  
  // 生成父子任务关系
  const parentTasks: string[] = [];
  
  for (let i = 0; i < count; i++) {
    const category = ['work', 'study', 'life', 'health'][Math.floor(Math.random() * 4)] as 'work' | 'study' | 'life' | 'health';
    const titleList = taskTitles[category as keyof typeof taskTitles];
    const title = titleList[Math.floor(Math.random() * titleList.length)];
    const description = taskDescriptions[Math.floor(Math.random() * taskDescriptions.length)];
    const priority = ['high', 'medium', 'low'][Math.floor(Math.random() * 3)] as 'high' | 'medium' | 'low';
    const difficulty = ['very-low', 'low', 'medium', 'high', 'very-high'][Math.floor(Math.random() * 5)] as 'very-low' | 'low' | 'medium' | 'high' | 'very-high';
    const estimatedTime = Math.floor(Math.random() * 240) + 15; // 15-255分钟
    const subcategory = subcategories[category as keyof typeof subcategories][Math.floor(Math.random() * subcategories[category as keyof typeof subcategories].length)];
    const createdAt = getRandomDate(sixMonthsAgo, now);
    const dueDate = getRandomDate(createdAt, new Date(now.getFullYear(), now.getMonth() + 3, now.getDate()));
    const completed = Math.random() > 0.6;
    
    let status: 'not-started' | 'in-progress' | 'completed' | 'overdue' = 'not-started';
    if (completed) {
      status = 'completed';
    } else if (dueDate < now) {
      status = 'overdue';
    } else if (Math.random() > 0.5) {
      status = 'in-progress';
    }
    
    const taskTags: string[] = [];
    const tagCount = Math.floor(Math.random() * 5) + 1;
    for (let j = 0; j < tagCount; j++) {
      const tag = tags[Math.floor(Math.random() * tags.length)];
      if (!taskTags.includes(tag)) {
        taskTags.push(tag);
      }
    }
    
    let parentId: string | undefined;
    if (i > 20 && Math.random() > 0.7 && parentTasks.length > 0) {
      parentId = parentTasks[Math.floor(Math.random() * parentTasks.length)];
    }
    
    const task: Task = {
      id: Date.now().toString() + i,
      title: title + (i % 5 === 0 ? ` ${i + 1}` : ''),
      description: description,
      priority,
      completed,
      createdAt,
      dueDate,
      tags: taskTags,
      difficulty,
      estimatedTime,
      category,
      subcategory,
      status,
      parentId
    };
    
    tasks.push(task);
    
    // 保存可能的父任务
    if (!parentId && Math.random() > 0.5) {
      parentTasks.push(task.id);
    }
  }
  
  return tasks;
};

// 习惯库
const habitsData = {
  health: [
    '每日晨跑', '做瑜伽', '冥想', '健康饮食', '充足睡眠',
    '多喝水', '伸展运动', '减少屏幕时间', '定期体检', '看牙医'
  ],
  study: [
    '阅读', '学习编程', '练习英语', '学习数学', '研究新技术',
    '撰写学习笔记', '参加在线课程', '做练习题', '阅读论文', '学习新语言'
  ],
  life: [
    '早起', '记账', '整理房间', '准备早餐', '与朋友联系',
    '计划一天', '写日记', '减少垃圾产生', '学习烹饪', '散步'
  ]
};

// 颜色库
const colors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#f97316', '#84cc16'];

// 生成习惯模拟数据
export const generateMockHabits = (): Habit[] => {
  const habits: Habit[] = [];
  const now = new Date();
  
  Object.entries(habitsData).forEach(([category, habitNames]) => {
    habitNames.forEach((name, index) => {
      const id = Date.now().toString() + category + index;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const checkins: string[] = [];
      
      // 生成30-90天的打卡记录
      const days = Math.floor(Math.random() * 61) + 30;
      for (let i = days; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        // 模拟打卡，70%的概率打卡
        if (Math.random() > 0.3) {
          checkins.push(date.toDateString());
        }
      }
      
      // 计算连续打卡天数
      let streak = 0;
      let currentDate = new Date();
      while (checkins.includes(currentDate.toDateString())) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      }
      
      // 计算完成率
      const dailyRate = (checkins.length / days) * 100;
      const weeklyRate = (checkins.filter(date => {
        const checkinDate = new Date(date);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return checkinDate >= weekAgo;
      }).length / 7) * 100;
      const monthlyRate = (checkins.filter(date => {
        const checkinDate = new Date(date);
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return checkinDate >= monthAgo;
      }).length / 30) * 100;
      
      const habit: Habit = {
        id,
        name,
        streak,
        lastChecked: checkins.length > 0 ? checkins[checkins.length - 1] : null,
        color,
        category: category as 'health' | 'study' | 'life',
        checkins,
        completionRate: {
          daily: parseFloat(dailyRate.toFixed(1)),
          weekly: parseFloat(weeklyRate.toFixed(1)),
          monthly: parseFloat(monthlyRate.toFixed(1))
        }
      };
      
      habits.push(habit);
    });
  });
  
  return habits;
};

// 生成模拟数据并保存到storage
export const generateAndSaveMockData = () => {
  const tasks = generateMockTasks();
  const habits = generateMockHabits();
  
  const storedData = getData() || {};
  storedData.tasks = tasks;
  storedData.habits = habits;
  saveData(storedData);
  
  console.log('模拟数据生成完成！');
  console.log(`生成了 ${tasks.length} 个任务`);
  console.log(`生成了 ${habits.length} 个习惯`);
};

// 重置模拟数据
export const resetMockData = () => {
  const storedData = getData() || {};
  delete storedData.tasks;
  delete storedData.habits;
  saveData(storedData);
  console.log('模拟数据已重置！');
};