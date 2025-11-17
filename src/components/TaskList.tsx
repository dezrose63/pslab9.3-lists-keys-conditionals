import TaskFilter from "./TaskFilter";
import TaskItem from "./TaskItem";
import { useState, useMemo } from "react";

export type TaskStatus = "pending" | "in-progress" | "completed";

export interface TaskFilters {
  status?: TaskStatus;
  priority?: "low" | "medium" | "high";
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: "low" | "medium" | "high";
  dueDate: string;
}

export interface TaskListProps {
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onDelete: (taskId: string) => void;
}

// 1. Map over the tasks and render a TaskListItem for each task
// 2. Pass the onStatusChange and onDelete to the TaskListItem
// 3. Add the select5 and delete button and use the nStatusChange and onDelete to handle the user interactions
// 4. Implement the filter feature

function TaskList({ tasks, onStatusChange, onDelete }: TaskListProps) {
  const [filters, setFilters] = useState<TaskFilters>({});

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filters.status && filters.priority) {
        return (
          task.status === filters.status && task.priority === filters.priority
        );
      }

      if (filters.status) return task.status === filters.status;

      if (filters.priority) return task.priority === filters.priority;

      return true;
    });
  }, [tasks, filters]);

  const handleFilterChange = (newFilters: TaskFilters) => {
    setFilters(newFilters);
  };

  return (
    <div>
      <TaskFilter onFilterChange={handleFilterChange} />

      {filteredTasks.length === 0 ? (
        <div className="p-4 text-sm text-gray-300">
          No tasks match these filters.
        </div>
      ) : (
        filteredTasks.map((task) => (
          <TaskItem
            task={task}
            key={task.id}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;
