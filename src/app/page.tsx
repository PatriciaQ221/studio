"use client"

import { useTasks } from '@/lib/hooks/use-tasks';
import { TaskForm } from '@/components/tasks/task-form';
import { TaskList } from '@/components/tasks/task-list';
import { CheckCircle2, LayoutGrid, BrainCircuit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const { 
    tasks, 
    allTasks, 
    filter, 
    setFilter, 
    addTask, 
    toggleTask, 
    deleteTask,
    isLoading 
  } = useTasks();

  const activeCount = allTasks.filter(t => !t.completed).length;
  const completedCount = allTasks.filter(t => t.completed).length;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <BrainCircuit className="h-12 w-12 text-primary animate-pulse" />
          <p className="text-muted-foreground font-medium">Initializing TaskFlow...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/60 backdrop-blur-md border-b mb-8">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg shadow-sm">
              <CheckCircle2 className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-primary">TaskFlow</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <Badge variant="outline" className="bg-white/50 text-xs py-0 h-6">
                {activeCount} Active
              </Badge>
              <Badge variant="secondary" className="bg-accent/10 text-accent border-none text-xs py-0 h-6">
                {completedCount} Completed
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 space-y-12">
        {/* Input Section */}
        <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <TaskForm onAdd={addTask} />
        </section>

        <Separator className="bg-muted/50" />

        {/* List Section */}
        <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          <TaskList 
            tasks={tasks} 
            filter={filter} 
            onFilterChange={setFilter} 
            onToggle={toggleTask} 
            onDelete={deleteTask} 
          />
        </section>
      </main>

      {/* Footer Info */}
      <footer className="mt-20 text-center text-muted-foreground text-sm py-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
          <p>Organize your day with TaskFlow</p>
          <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
        </div>
        <p className="opacity-50">&copy; {new Date().getFullYear()} TaskFlow Studio</p>
      </footer>
    </div>
  );
}