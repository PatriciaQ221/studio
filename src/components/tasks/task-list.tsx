"use client"

import { Task, TaskFilter } from '@/lib/types/task';
import { TaskItem } from './task-item';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutList, CheckCircle2, Circle } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
}

export function TaskList({ tasks, onToggle, onDelete, filter, onFilterChange }: TaskListProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <LayoutList className="h-5 w-5 text-primary" />
          Task List
        </h2>
        
        <Tabs value={filter} onValueChange={(v) => onFilterChange(v as TaskFilter)}>
          <TabsList className="bg-muted/50">
            <TabsTrigger value="all" className="text-xs sm:text-sm">All</TabsTrigger>
            <TabsTrigger value="active" className="text-xs sm:text-sm flex gap-1.5">
              <Circle className="h-3 w-3" /> Active
            </TabsTrigger>
            <TabsTrigger value="completed" className="text-xs sm:text-sm flex gap-1.5">
              <CheckCircle2 className="h-3 w-3" /> Done
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed rounded-xl border-muted bg-white/30">
          <div className="bg-muted/50 p-4 rounded-full mb-4">
            <LayoutList className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg">No tasks found</h3>
          <p className="text-muted-foreground max-w-xs mx-auto">
            {filter === 'all' 
              ? "Start by adding your first task using the form above." 
              : `You have no ${filter} tasks right now.`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
          {tasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={onToggle} 
              onDelete={onDelete} 
            />
          ))}
        </div>
      )}
    </div>
  );
}