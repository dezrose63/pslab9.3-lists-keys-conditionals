import type { TaskStatus } from "./TaskList";
import { useState } from "react";

export interface TaskFilterProps {
  onFilterChange: (filters: {
    status?: TaskStatus;
    priority?: "low" | "medium" | "high";
  }) => void;
}

function TaskFilter({ onFilterChange }: TaskFilterProps) {
  const [filters, setFilters] = useState({
    status: undefined,
    priority: undefined,
  });

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));

    const newFilter = {
      ...filters,
      [name]: value,
    };

    onFilterChange(newFilter);
  };

  return (
    <div className="flex gap-4 p-4">
      <div>
        <label
            for="status-filter"
            className="block text-sm font-medium text-gray-700 mb-1"
        >Status</label>
            <select
              id="status-filter"
              onChange={handleChange}
              className="bg-white dark:bg-gray-800 px-2 py-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
      </div>
      <div>
         <label
            for="priority-filter"
            className="block text-sm font-medium text-gray-700 mb-1"
         >Priority</label>
            <select
              id="priority-filter"
              onChange={handleChange}
              className="bg-white dark:bg-gray-800 px-2 py-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
              <option value="all">All Priorities</option>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
      </div>
    </div>
   
  );
}

    // {/* <select name="priority" onChange={handleChange} className="bg-zinc-900"> */}

export default TaskFilter;
