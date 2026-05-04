import { writable } from 'svelte/store';

export type AssignmentStatus = 'pending' | 'done';
export type AssignmentPriority = 'low' | 'medium' | 'high';

export interface GradeItem {
  item: string;
  score: number;
  weight: number;
}

export interface Course {
  id: number;
  name: string;
  lecturer: string;
  location: string;
  color: string;
  overall: number;
  grades: GradeItem[];
}

export interface ClassItem {
  id: number;
  startTime: string;
  endTime: string;
  course: string;
  location: string;
  note: string;
}

export interface Preferences {
  semester: string;
  studyGoal: string;
}

const DEFAULT_ASSIGNMENTS = [];
const DEFAULT_COURSES = [];
const DEFAULT_CLASSES = [];

const DEFAULT_PREFERENCES = {
  semester: '',
  studyGoal: '',
};

const getStored = (key: string, defaultValue: any) => {
  if (typeof window === 'undefined') return defaultValue;
  const stored = localStorage.getItem(key);
  if (stored === null) return defaultValue;
  try {
    return JSON.parse(stored);
  } catch (e) {
    return defaultValue;
  }
};

export const assignments = writable(getStored('aura_assignments', DEFAULT_ASSIGNMENTS));
export const courses = writable<Course[]>(getStored('aura_courses', DEFAULT_COURSES));
export const classes = writable<ClassItem[]>(getStored('aura_classes', DEFAULT_CLASSES));
export const preferences = writable<Preferences>(getStored('aura_preferences', DEFAULT_PREFERENCES));

if (typeof window !== 'undefined') {
  assignments.subscribe(val => localStorage.setItem('aura_assignments', JSON.stringify(val)));
  courses.subscribe(val => localStorage.setItem('aura_courses', JSON.stringify(val)));
  classes.subscribe(val => localStorage.setItem('aura_classes', JSON.stringify(val)));
  preferences.subscribe(val => localStorage.setItem('aura_preferences', JSON.stringify(val)));
}

export const clearAllData = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('aura_assignments');
    localStorage.removeItem('aura_courses');
    localStorage.removeItem('aura_classes');
    localStorage.removeItem('aura_preferences');
  }
  assignments.set([]);
  courses.set([]);
  classes.set([]);
  preferences.set({
    semester: '',
    studyGoal: '',
  });
};
