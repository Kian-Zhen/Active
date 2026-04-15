// 任务数据定义
export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  createdAt: Date;
  dueDate: Date;
  tags: string[];
  difficulty: 'very-low' | 'low' | 'medium' | 'high' | 'very-high';
  estimatedTime: number;
  category: 'work' | 'study' | 'life' | 'health';
  subcategory: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'overdue';
}

// 子类别定义
export interface Subcategory {
  id: string;
  name: string;
  parentCategory: 'work' | 'study' | 'life' | 'health';
  parentSubcategoryId?: string;
}

// 任务数据
export const tasks: Task[] = [
  // 工作类任务
  {
    id: '1',
    title: '参加团队会议',
    description: '讨论项目进展和下一步计划，需要准备相关材料。',
    priority: 'high',
    completed: false,
    createdAt: new Date('2026-03-23'),
    dueDate: new Date('2026-03-24T08:00:00'),
    tags: ['会议', '团队', '工作'],
    difficulty: 'medium',
    estimatedTime: 60,
    category: 'work',
    subcategory: '会议',
    status: 'not-started'
  },
  {
    id: '2',
    title: '完成项目提案',
    description: '撰写详细的项目提案，包括目标、计划和预算。',
    priority: 'high',
    completed: false,
    createdAt: new Date('2026-03-20'),
    dueDate: new Date('2026-03-27T08:00:00'),
    tags: ['项目', '提案', '工作'],
    difficulty: 'high',
    estimatedTime: 120,
    category: 'work',
    subcategory: '开发',
    status: 'in-progress'
  },
  {
    id: '3',
    title: '代码审查',
    description: '审查团队成员提交的代码，确保代码质量和安全性。',
    priority: 'medium',
    completed: false,
    createdAt: new Date('2026-03-22'),
    dueDate: new Date('2026-03-25T12:00:00'),
    tags: ['代码', '审查', '工作'],
    difficulty: 'medium',
    estimatedTime: 90,
    category: 'work',
    subcategory: '开发',
    status: 'not-started'
  },
  {
    id: '4',
    title: '客户沟通',
    description: '与客户电话沟通，了解他们的需求和反馈。',
    priority: 'high',
    completed: false,
    createdAt: new Date('2026-03-21'),
    dueDate: new Date('2026-03-24T14:00:00'),
    tags: ['客户', '沟通', '工作'],
    difficulty: 'low',
    estimatedTime: 45,
    category: 'work',
    subcategory: '客户沟通',
    status: 'not-started'
  },
  {
    id: '5',
    title: '整理文档',
    description: '整理项目相关文档，确保文档的完整性和准确性。',
    priority: 'low',
    completed: true,
    createdAt: new Date('2026-03-19'),
    dueDate: new Date('2026-03-22T16:00:00'),
    tags: ['文档', '整理', '工作'],
    difficulty: 'low',
    estimatedTime: 60,
    category: 'work',
    subcategory: '文档',
    status: 'completed'
  },
  
  // 学习类任务
  {
    id: '6',
    title: '学习TypeScript高级特性',
    description: '学习TypeScript的泛型、装饰器等高级特性。',
    priority: 'medium',
    completed: false,
    createdAt: new Date('2026-03-21'),
    dueDate: new Date('2026-03-30T08:00:00'),
    tags: ['学习', '编程', 'TypeScript'],
    difficulty: 'medium',
    estimatedTime: 90,
    category: 'study',
    subcategory: '编程',
    status: 'not-started'
  },
  {
    id: '7',
    title: '阅读技术书籍',
    description: '阅读《深入理解计算机系统》第三章。',
    priority: 'medium',
    completed: false,
    createdAt: new Date('2026-03-20'),
    dueDate: new Date('2026-03-26T20:00:00'),
    tags: ['学习', '阅读', '技术'],
    difficulty: 'high',
    estimatedTime: 120,
    category: 'study',
    subcategory: '阅读',
    status: 'in-progress'
  },
  {
    id: '8',
    title: '练习算法题',
    description: '在LeetCode上完成3道中等难度的算法题。',
    priority: 'high',
    completed: false,
    createdAt: new Date('2026-03-23'),
    dueDate: new Date('2026-03-24T21:00:00'),
    tags: ['学习', '算法', '编程'],
    difficulty: 'high',
    estimatedTime: 150,
    category: 'study',
    subcategory: '编程',
    status: 'not-started'
  },
  {
    id: '9',
    title: '学习英语',
    description: '背诵50个英语单词，练习听力30分钟。',
    priority: 'low',
    completed: true,
    createdAt: new Date('2026-03-19'),
    dueDate: new Date('2026-03-20T07:00:00'),
    tags: ['学习', '英语', '语言'],
    difficulty: 'low',
    estimatedTime: 45,
    category: 'study',
    subcategory: '语言',
    status: 'completed'
  },
  {
    id: '10',
    title: '参加技术讲座',
    description: '参加线上技术讲座，主题是人工智能的最新发展。',
    priority: 'medium',
    completed: false,
    createdAt: new Date('2026-03-22'),
    dueDate: new Date('2026-03-25T19:00:00'),
    tags: ['学习', '讲座', '技术'],
    difficulty: 'medium',
    estimatedTime: 90,
    category: 'study',
    subcategory: '技能培训',
    status: 'not-started'
  },
  
  // 生活类任务
  {
    id: '11',
    title: '打扫房间',
    description: '打扫卧室和客厅，整理衣物和书籍。',
    priority: 'low',
    completed: true,
    createdAt: new Date('2026-03-19'),
    dueDate: new Date('2026-03-22T08:00:00'),
    tags: ['家务', '生活'],
    difficulty: 'low',
    estimatedTime: 60,
    category: 'life',
    subcategory: '家务',
    status: 'completed'
  },
  {
    id: '12',
    title: '购物',
    description: '购买日常生活用品和食材。',
    priority: 'medium',
    completed: false,
    createdAt: new Date('2026-03-23'),
    dueDate: new Date('2026-03-24T10:00:00'),
    tags: ['购物', '生活'],
    difficulty: 'low',
    estimatedTime: 90,
    category: 'life',
    subcategory: '购物',
    status: 'not-started'
  },
  {
    id: '13',
    title: '规划周末',
    description: '制定周末的活动计划，包括休息和娱乐。',
    priority: 'low',
    completed: false,
    createdAt: new Date('2026-03-24'),
    dueDate: new Date('2026-03-25T20:00:00'),
    tags: ['规划', '生活', '周末'],
    difficulty: 'very-low',
    estimatedTime: 30,
    category: 'life',
    subcategory: '规划',
    status: 'not-started'
  },
  {
    id: '14',
    title: '与朋友聚餐',
    description: '与朋友一起聚餐，交流近期生活和工作。',
    priority: 'medium',
    completed: false,
    createdAt: new Date('2026-03-22'),
    dueDate: new Date('2026-03-26T18:00:00'),
    tags: ['社交', '生活', '朋友'],
    difficulty: 'low',
    estimatedTime: 180,
    category: 'life',
    subcategory: '社交',
    status: 'not-started'
  },
  {
    id: '15',
    title: '维修家电',
    description: '联系维修人员修理损坏的洗衣机。',
    priority: 'high',
    completed: false,
    createdAt: new Date('2026-03-21'),
    dueDate: new Date('2026-03-23T14:00:00'),
    tags: ['维修', '生活', '家电'],
    difficulty: 'medium',
    estimatedTime: 120,
    category: 'life',
    subcategory: '维修',
    status: 'overdue'
  },
  
  // 健康类任务
  {
    id: '16',
    title: '每日晨跑',
    description: '早起进行30分钟的晨跑，保持身体健康。',
    priority: 'medium',
    completed: false,
    createdAt: new Date('2026-03-22'),
    dueDate: new Date('2026-03-23T06:30:00'),
    tags: ['运动', '健康', '晨跑'],
    difficulty: 'medium',
    estimatedTime: 30,
    category: 'health',
    subcategory: '运动',
    status: 'not-started'
  },
  {
    id: '17',
    title: '健康饮食',
    description: '准备健康的午餐和晚餐，控制卡路里摄入。',
    priority: 'medium',
    completed: true,
    createdAt: new Date('2026-03-19'),
    dueDate: new Date('2026-03-20T12:00:00'),
    tags: ['健康', '饮食'],
    difficulty: 'low',
    estimatedTime: 60,
    category: 'health',
    subcategory: '饮食',
    status: 'completed'
  },
  {
    id: '18',
    title: '冥想',
    description: '进行15分钟的冥想，放松身心，减轻压力。',
    priority: 'low',
    completed: false,
    createdAt: new Date('2026-03-23'),
    dueDate: new Date('2026-03-23T21:30:00'),
    tags: ['健康', '冥想', '心理'],
    difficulty: 'low',
    estimatedTime: 15,
    category: 'health',
    subcategory: '心理',
    status: 'not-started'
  },
  {
    id: '19',
    title: '体检',
    description: '去医院进行年度体检，了解身体状况。',
    priority: 'high',
    completed: false,
    createdAt: new Date('2026-03-20'),
    dueDate: new Date('2026-03-28T09:00:00'),
    tags: ['健康', '体检'],
    difficulty: 'medium',
    estimatedTime: 120,
    category: 'health',
    subcategory: '体检',
    status: 'not-started'
  },
  {
    id: '20',
    title: '充足睡眠',
    description: '确保每天睡眠8小时，保持良好的作息习惯。',
    priority: 'medium',
    completed: true,
    createdAt: new Date('2026-03-19'),
    dueDate: new Date('2026-03-20T00:00:00'),
    tags: ['健康', '睡眠'],
    difficulty: 'low',
    estimatedTime: 480,
    category: 'health',
    subcategory: '睡眠',
    status: 'completed'
  },
  {
    id: '21',
    title: '瑜伽练习',
    description: '进行45分钟的瑜伽练习，提高身体柔韧性。',
    priority: 'low',
    completed: false,
    createdAt: new Date('2026-03-24'),
    dueDate: new Date('2026-03-24T18:00:00'),
    tags: ['健康', '瑜伽', '运动'],
    difficulty: 'medium',
    estimatedTime: 45,
    category: 'health',
    subcategory: '运动',
    status: 'not-started'
  }
];

// 子类别数据
export const subcategories: Subcategory[] = [
  // 工作类子类别
  { id: 'work-1', name: '开发', parentCategory: 'work' },
  { id: 'work-2', name: '设计', parentCategory: 'work' },
  { id: 'work-3', name: '测试', parentCategory: 'work' },
  { id: 'work-4', name: '文档', parentCategory: 'work' },
  { id: 'work-5', name: '会议', parentCategory: 'work' },
  { id: 'work-6', name: '管理', parentCategory: 'work' },
  { id: 'work-7', name: '客户沟通', parentCategory: 'work' },
  
  // 学习类子类别
  { id: 'study-1', name: '编程', parentCategory: 'study' },
  { id: 'study-2', name: '语言', parentCategory: 'study' },
  { id: 'study-3', name: '数学', parentCategory: 'study' },
  { id: 'study-4', name: '科学', parentCategory: 'study' },
  { id: 'study-5', name: '人文', parentCategory: 'study' },
  { id: 'study-6', name: '艺术', parentCategory: 'study' },
  { id: 'study-7', name: '技能培训', parentCategory: 'study' },
  { id: 'study-8', name: '阅读', parentCategory: 'study' },
  
  // 生活类子类别
  { id: 'life-1', name: '家务', parentCategory: 'life' },
  { id: 'life-2', name: '购物', parentCategory: 'life' },
  { id: 'life-3', name: '社交', parentCategory: 'life' },
  { id: 'life-4', name: '娱乐', parentCategory: 'life' },
  { id: 'life-5', name: '理财', parentCategory: 'life' },
  { id: 'life-6', name: '规划', parentCategory: 'life' },
  { id: 'life-7', name: '维修', parentCategory: 'life' },
  
  // 健康类子类别
  { id: 'health-1', name: '运动', parentCategory: 'health' },
  { id: 'health-2', name: '饮食', parentCategory: 'health' },
  { id: 'health-3', name: '睡眠', parentCategory: 'health' },
  { id: 'health-4', name: '心理', parentCategory: 'health' },
  { id: 'health-5', name: '体检', parentCategory: 'health' },
  { id: 'health-6', name: '保健', parentCategory: 'health' },
  { id: 'health-7', name: '休息', parentCategory: 'health' }
];
