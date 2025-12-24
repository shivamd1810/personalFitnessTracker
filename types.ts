
export interface ExerciseLog {
  kg: number;
  reps: number;
}

export interface WorkoutLog {
  type: 'A' | 'B' | null;
  logs: Record<string, ExerciseLog[]>; // exerciseName -> sets
}

export interface DayData {
  date: string; // ISO format YYYY-MM-DD
  weight: number;
  proteinGoalMet: boolean;
  workout: WorkoutLog;
}

export interface SprintData {
  days: Record<string, DayData>;
}

export interface Exercise {
  name: string;
  target: string;
}

export type WorkoutType = 'A' | 'B';

export interface WorkoutDefinition {
  name: string;
  exercises: Exercise[];
}
