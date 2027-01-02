export interface Task {
  id: number;
  title: string;
  completed: boolean;
}
export type FilterStatus  = 'all' | 'completed' | 'pending';
