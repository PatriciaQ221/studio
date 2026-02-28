"use client"

import { Task } from '@/lib/types/task';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Trash2, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className={cn(
      "group transition-all duration-200 border-l-4 overflow-hidden",
      task.completed ? "border-l-muted opacity-80" : "border-l-primary shadow-sm hover:shadow-md"
    )}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="pt-1">
            <Checkbox 
              checked={task.completed} 
              onCheckedChange={() => onToggle(task.id)}
              className="w-5 h-5"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className={cn(
                "text-base font-semibold transition-all truncate",
                task.completed && "line-through text-muted-foreground"
              )}>
                {task.title}
              </h3>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-destructive hover:bg-destructive/10"
                  onClick={() => onDelete(task.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {task.details && (
              <p className={cn(
                "text-sm text-muted-foreground mt-1 line-clamp-2",
                task.completed && "opacity-50"
              )}>
                {task.details}
              </p>
            )}

            {task.subTasks && task.subTasks.length > 0 && (
              <div className="mt-3">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-7 text-xs px-2 gap-1"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  {task.subTasks.length} Sub-tasks
                  {task.subTasks.filter(st => st.completed).length > 0 && (
                    <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
                      {task.subTasks.filter(st => st.completed).length}/{task.subTasks.length}
                    </Badge>
                  )}
                </Button>

                {isExpanded && (
                  <div className="mt-2 space-y-2 pl-4 border-l-2 border-muted">
                    {task.subTasks.map(sub => (
                      <div key={sub.id} className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                          <span className="text-sm font-medium">{sub.title}</span>
                        </div>
                        {sub.description && (
                          <p className="text-xs text-muted-foreground ml-3.5 italic">{sub.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}