import { User } from "@/types/user";

const STORAGE_KEY = "library_users";
const CURRENT_USER_KEY = "current_user";

export const saveUser = (user: User): void => {
  const users = getStoredUsers();
  users.push(user);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

export const getStoredUsers = (): User[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const findUserByEmail = (email: string): User | null => {
  const users = getStoredUsers();
  return users.find((user) => user.email === email) || null;
};

export const setCurrentUser = (user: User): void => {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(CURRENT_USER_KEY);
  return stored ? JSON.parse(stored) : null;
};

export const clearCurrentUser = (): void => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const generateUserId = (): string => {
  return "user_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
};
