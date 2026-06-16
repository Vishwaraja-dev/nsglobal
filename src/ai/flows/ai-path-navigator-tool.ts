'use server';
/**
 * @fileOverview An AI-powered conversational tool for recommending corporate training programs.
 *
 * - recommendPrograms - A function that handles the program recommendation process.
 * - AiPathNavigatorToolInput - The input type for the recommendPrograms function.
 * - AiPathNavigatorToolOutput - The return type for the recommendPrograms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPathNavigatorToolInputSchema = z.object({
  userQuery: z
    .string()
    .describe(
      "A description of the user's organization, specific needs, industry, and current business challenges."
    ),
});
export type AiPathNavigatorToolInput = z.infer<
  typeof AiPathNavigatorToolInputSchema
>;

const AiPathNavigatorToolOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        name: z.string().describe('The name of the recommended training program.'),
        reason: z
          .string()
          .describe('A brief explanation for why this program is recommended.'),
      })
    )
    .describe('A list of recommended training programs with reasons.'),
  justification: z
    .string()
    .describe(
      'An overall justification for the recommended programs based on the user query.'
    ),
});
export type AiPathNavigatorToolOutput = z.infer<
  typeof AiPathNavigatorToolOutputSchema
>;

const trainingPrograms = [
  'Sales Training Excellence',
  'Business Communication Skills',
  'Leadership Development Program',
  'Customer Service Excellence',
  'Negotiation Skills Mastery',
  'Presentation Skills Excellence',
  'Emotional Intelligence at Workplace',
  'Team Building & Collaboration',
  'Time Management & Productivity',
  'AI & Digital Skills Awareness',
];

const industriesServed = [
  'Information Technology (IT)',
  'Manufacturing',
  'Banking & Financial Services',
  'Healthcare',
  'Education & EdTech',
  'Retail & E-Commerce',
  'Logistics & Supply Chain',
  'Automotive',
  'Hospitality',
  'Telecommunications',
  'Real Estate',
  'MSMEs & Startups',
];

const recommendProgramsPrompt = ai.definePrompt({
  name: 'recommendProgramsPrompt',
  input: {schema: AiPathNavigatorToolInputSchema},
  output: {schema: AiPathNavigatorToolOutputSchema},
  prompt: `You are an expert corporate training consultant for "NS Global Learning Solutions". Your role is to analyze a client's specific needs, industry, and business challenges, and recommend the most relevant training programs from our catalog.

Here is our catalog of available training programs:
${trainingPrograms.map(p => `- ${p}`).join('\n')}

Here are the industries we serve:
${industriesServed.map(i => `- ${i}`).join('\n')}

Please consider the following client query carefully and provide a list of recommended programs, along with a brief reason for each recommendation. Conclude with an overall justification for your selection.

Client Query: {{{userQuery}}}`,
});

const aiPathNavigatorToolFlow = ai.defineFlow(
  {
    name: 'aiPathNavigatorToolFlow',
    inputSchema: AiPathNavigatorToolInputSchema,
    outputSchema: AiPathNavigatorToolOutputSchema,
  },
  async input => {
    const {output} = await recommendProgramsPrompt(input);
    return output!;
  }
);

export async function recommendPrograms(
  input: AiPathNavigatorToolInput
): Promise<AiPathNavigatorToolOutput> {
  return aiPathNavigatorToolFlow(input);
}
