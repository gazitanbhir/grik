'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState, useTransition } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateTopicsAction } from './actions';
import { Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  academicBackground: z
    .string()
    .min(10, { message: 'Please provide more details about your background.' }),
  interests: z
    .string()
    .min(10, { message: 'Please provide more details about your interests.' }),
});

export function TopicSuggestionTool() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      academicBackground: '',
      interests: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setSuggestions([]);
    startTransition(async () => {
      const result = await generateTopicsAction(values);
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      } else if (result.data) {
        setSuggestions(result.data.topicSuggestions);
        toast({
          title: 'Success!',
          description: 'Here are your AI-generated topic suggestions.',
        });
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Sparkles className="h-6 w-6 text-accent" />
        <h3 className="font-headline text-xl font-bold">AI Topic Suggester</h3>
      </div>
      <p className="text-sm text-muted-foreground">
        Fill out your background and interests, and our AI will generate
        personalized research topic ideas to get you started.
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="academicBackground"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Academic Background</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., Final year undergrad in Computer Science, with a focus on machine learning..."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="interests"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Research Interests</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., Interested in natural language processing, specifically sentiment analysis and chatbots."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Generate Topics
          </Button>
        </form>
      </Form>
      {suggestions.length > 0 && (
        <div className="space-y-4 pt-4">
          <h4 className="font-headline font-semibold">Suggested Topics:</h4>
          <ul className="list-decimal list-inside space-y-2 rounded-md border bg-background p-4">
            {suggestions.map((suggestion, index) => (
              <li key={index}>{suggestion}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
