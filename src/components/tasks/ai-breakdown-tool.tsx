"use client"

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, Loader2, ListTodo, Plus } from 'lucide-react';
import { aiTaskBreakdown } from '@/ai/flows/ai-task-breakdown-flow';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

interface AiBreakdownToolProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (title: string, subTasks: { title: string, description: string }[]) => void;
}

export function AiBreakdownTool({ isOpen, onClose, onSelect }: AiBreakdownToolProps) {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ title: string, subTasks: { title: string, description: string }[] } | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    try {
      const response = await aiTaskBreakdown({ highLevelTaskDescription: prompt });
      setResult({
        title: prompt,
        subTasks: response.subTasks
      });
    } catch (error) {
      console.error("AI breakdown failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = () => {
    if (result) {
      onSelect(result.title, result.subTasks);
      handleReset();
      onClose();
    }
  };

  const handleReset = () => {
    setPrompt('');
    setResult(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if(!open) { onClose(); handleReset(); } }}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            AI Task Breakdown
          </DialogTitle>
          <DialogDescription>
            Enter a complex task, and we'll break it down into actionable steps.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {!result ? (
            <div className="space-y-4">
              <Input
                placeholder="e.g., Plan a 3-day trip to Tokyo"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                disabled={isLoading}
              />
              <Button 
                onClick={handleGenerate} 
                className="w-full bg-accent hover:bg-accent/90 gap-2"
                disabled={isLoading || !prompt.trim()}
              >
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                {isLoading ? "Analyzing..." : "Generate Breakdown"}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3 bg-muted rounded-lg flex items-center justify-between">
                <span className="font-semibold text-sm truncate pr-4">{result.title}</span>
                <Badge variant="outline" className="bg-white">{result.subTasks.length} Steps</Badge>
              </div>
              
              <ScrollArea className="h-[250px] border rounded-md p-4">
                <div className="space-y-4">
                  {result.subTasks.map((sub, i) => (
                    <div key={i} className="flex gap-3 items-start group">
                      <div className="bg-accent/10 text-accent font-bold text-xs h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-semibold">{sub.title}</h4>
                        <p className="text-xs text-muted-foreground">{sub.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={handleReset}>
                  Try Another
                </Button>
                <Button className="flex-1 bg-primary gap-2" onClick={handleAdd}>
                  <Plus className="h-4 w-4" />
                  Add to My Tasks
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}