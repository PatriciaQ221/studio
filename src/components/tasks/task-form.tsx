"use client"

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Plus, Sparkles, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AiBreakdownTool } from './ai-breakdown-tool';

interface TaskFormProps {
  onAdd: (title: string, details?: string, subTasks?: { title: string, description: string }[]) => void;
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [showDetails, setShowDetails] = useState(false);
  const [isAiToolOpen, setIsAiToolOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, details);
    setTitle('');
    setDetails('');
    setShowDetails(false);
  };

  const handleAiGenerated = (title: string, subTasks: { title: string, description: string }[]) => {
    onAdd(title, "Generated breakdown with AI", subTasks);
  };

  return (
    <Card className="border-none shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-primary">Add New Task</CardTitle>
            <CardDescription>What needs to be done today?</CardDescription>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2 border-accent/20 text-accent hover:bg-accent/5"
            onClick={() => setIsAiToolOpen(true)}
          >
            <Sparkles className="h-4 w-4" />
            AI Breakdown
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 text-lg py-6 shadow-sm border-muted-foreground/20 focus-visible:ring-primary"
            />
            <Button type="submit" size="lg" className="px-6 h-[52px] bg-primary hover:bg-primary/90 font-bold">
              <Plus className="h-6 w-6" />
            </Button>
          </div>

          {!showDetails ? (
            <Button 
              type="button" 
              variant="link" 
              className="p-0 h-auto text-xs text-muted-foreground hover:text-primary transition-colors"
              onClick={() => setShowDetails(true)}
            >
              + Add description & details
            </Button>
          ) : (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-muted-foreground">Description</label>
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon" 
                  className="h-6 w-6" 
                  onClick={() => setShowDetails(false)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
              <Textarea 
                placeholder="Elaborate on the task..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="resize-none min-h-[80px]"
              />
            </div>
          )}
        </form>
      </CardContent>

      <AiBreakdownTool 
        isOpen={isAiToolOpen} 
        onClose={() => setIsAiToolOpen(false)} 
        onSelect={handleAiGenerated}
      />
    </Card>
  );
}