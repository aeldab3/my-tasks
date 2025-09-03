import { InjectionToken, Provider } from "@angular/core";

export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';
export type TaskStatusOptionValue = 'open' | 'in-progress' | 'done';
type TaskStatusOptions = { value: TaskStatusOptionValue, taskStatus: TaskStatus, text: string} [];

export const TASK_STATUS_OPTIONS = new InjectionToken<TaskStatusOptions>('task-status-options'); //InjectionToken It is used to provide a type-safe way to inject values that are not classes, such as configuration objects or primitive values, into Angular's dependency injection system.

export const TaskStatusOptions: TaskStatusOptions = [
  {
    value: 'open',
    taskStatus: 'OPEN',
    text: 'Open',
  },
  {
    value: 'in-progress',
    taskStatus: 'IN_PROGRESS',
    text: 'In-Progress',
  },
  {
    value: 'done',
    taskStatus: 'DONE',
    text: 'Completed',
  },
];

export const taskStatusOptionsProvider : Provider = {
provide: TASK_STATUS_OPTIONS,
useValue: TaskStatusOptions
};

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}
