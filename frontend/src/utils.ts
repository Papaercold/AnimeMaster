
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const API_BASE = 'http://127.0.0.1:5000'; 
export const LOCAL_STORAGE_KEY = 'otaku-library-backup';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
