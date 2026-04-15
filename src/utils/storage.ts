// 跨页面记忆核心工具
const STORAGE_KEY = "trae-task-data";

// 保存数据（所有页面都能读到）
export function saveData(data: any) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("保存失败", e);
  }
}

// 获取数据（任何页面都能调用）
export function getData() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
}

// 清除数据
export function clearData() {
  localStorage.removeItem(STORAGE_KEY);
}