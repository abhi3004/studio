'use client';

import { suggestIntelligentConnectors } from '@/ai/flows/suggest-intelligent-connectors';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { Sparkles, Terminal } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const formSchema = z.object({
  description: z.string().min(10, 'Please describe your shapes and their relationships in more detail.'),
});

export default function AiConnector() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestIntelligentConnectors({ shapeDescriptions: values.description });
      setSuggestion(result.connectorSuggestions);
    } catch (error) {
      console.error('AI suggestion failed:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Could not get a suggestion from the AI.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon">
              <Sparkles />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>
          <p>AI Connector Suggestions</p>
        </TooltipContent>
      </Tooltip>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Intelligent Shape Connectors</DialogTitle>
          <DialogDescription>
            Describe the shapes on your canvas and their intended relationship. Our AI will suggest the best way to connect them.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Shape Descriptions</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'I have a 'User' rectangle and a 'Database' rectangle. The user should be able to read from the database.'"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={loading}>
                {loading ? 'Thinking...' : 'Get Suggestion'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
        {suggestion && (
          <Alert>
            <Terminal className="h-4 w-4" />
            <AlertTitle>Suggestion</AlertTitle>
            <AlertDescription>{suggestion}</AlertDescription>
          </Alert>
        )}
      </DialogContent>
    </Dialog>
  );
}
