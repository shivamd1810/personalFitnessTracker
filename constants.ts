
import { WorkoutType, WorkoutDefinition } from './types';

export const SPRINT_START = '2024-12-24';
export const SPRINT_END = '2025-01-02';

export const WORKOUT_DEFS: Record<WorkoutType, WorkoutDefinition> = {
  A: {
    name: "Legs & Back",
    exercises: [
      { name: "Goblet Squats", target: "3 sets x 12" },
      { name: "Lat Pulldowns", target: "3 sets x 10" },
      { name: "Seated Rows", target: "3 sets x 12" },
      { name: "Walking Lunges", target: "3 sets x 10/leg" },
      { name: "Bicep Curls", target: "3 sets x 12" }
    ]
  },
  B: {
    name: "Push & Shoulders",
    exercises: [
      { name: "Dumbbell Bench Press", target: "3 sets x 10" },
      { name: "Overhead Press", target: "3 sets x 10" },
      { name: "Incline Flys", target: "3 sets x 12" },
      { name: "Lateral Raises", target: "3 sets x 15" },
      { name: "Tricep Extensions", target: "3 sets x 12" }
    ]
  }
};

export const getSprintDates = () => {
  const dates = [];
  let current = new Date(SPRINT_START);
  const end = new Date(SPRINT_END);
  
  while (current <= end) {
    dates.push(current.toISOString().split('T')[0]);
    current.setDate(current.getDate() + 1);
  }
  return dates;
};
