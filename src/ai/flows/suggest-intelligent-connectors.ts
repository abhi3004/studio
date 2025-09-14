// src/ai/flows/suggest-intelligent-connectors.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting intelligent connectors between shapes on a whiteboard.
 *
 * - suggestIntelligentConnectors - A function that takes a description of shapes and their relationships and suggests how to connect them.
 * - SuggestIntelligentConnectorsInput - The input type for the suggestIntelligentConnectors function.
 * - SuggestIntelligentConnectorsOutput - The output type for the suggestIntelligentConnectors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestIntelligentConnectorsInputSchema = z.object({
  shapeDescriptions: z
    .string()
    .describe(
      'A description of the shapes on the whiteboard and their intended relationships.'
    ),
});
export type SuggestIntelligentConnectorsInput = z.infer<
  typeof SuggestIntelligentConnectorsInputSchema
>;

const SuggestIntelligentConnectorsOutputSchema = z.object({
  connectorSuggestions: z
    .string()
    .describe(
      'A description of how the shapes should be connected, including the type of connector and the connection points.'
    ),
});
export type SuggestIntelligentConnectorsOutput = z.infer<
  typeof SuggestIntelligentConnectorsOutputSchema
>;

export async function suggestIntelligentConnectors(
  input: SuggestIntelligentConnectorsInput
): Promise<SuggestIntelligentConnectorsOutput> {
  return suggestIntelligentConnectorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestIntelligentConnectorsPrompt',
  input: {schema: SuggestIntelligentConnectorsInputSchema},
  output: {schema: SuggestIntelligentConnectorsOutputSchema},
  prompt: `You are an AI assistant that suggests intelligent connectors between shapes on a whiteboard.

  Given the following description of shapes and their intended relationships, suggest how to connect them using appropriate connectors to create a logical diagram. Be specific with the connection points.

  Shape Descriptions: {{{shapeDescriptions}}}

  Connector Suggestions:`,
});

const suggestIntelligentConnectorsFlow = ai.defineFlow(
  {
    name: 'suggestIntelligentConnectorsFlow',
    inputSchema: SuggestIntelligentConnectorsInputSchema,
    outputSchema: SuggestIntelligentConnectorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
