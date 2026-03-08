'use server';
/**
 * @fileOverview An AI tool for generating concise and impactful descriptions for projects and brief summaries for blog posts.
 *
 * - summarizePortfolioContent - A function that handles the content summarization process.
 * - SummarizePortfolioContentInput - The input type for the summarizePortfolioContent function.
 * - SummarizePortfolioContentOutput - The return type for the summarizePortfolioContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input for project summarization
export const ProjectSummaryInputSchema = z.object({
  title: z.string().describe('The title of the project (e.g., "E-commerce Redesign").'),
  description: z.string().describe('Detailed description of the project.'),
  techStack: z.array(z.string()).describe('Technologies used in the project (e.g., ["Next.js", "Tailwind CSS"]).'),
  problemsSolved: z.string().describe('Problems addressed by the project.'),
  role: z.string().describe('Your role in the project.'),
  impact: z.array(z.string()).describe('Key achievements and impact of the project (e.g., ["Increased conversion by 15%", "Reduced load time by 20%"]).'),
});

// Input for blog post summarization
export const BlogSummaryInputSchema = z.object({
  title: z.string().describe('The title of the blog post (e.g., "My Journey into Web3").'),
  content: z.string().describe('The full content of the blog post.'),
});

// Combined input for the main flow
export const SummarizePortfolioContentInputSchema = z.discriminatedUnion('contentType', [
  z.object({
    contentType: z.literal('project'),
    details: ProjectSummaryInputSchema,
  }),
  z.object({
    contentType: z.literal('blog'),
    details: BlogSummaryInputSchema,
  }),
]);

export type SummarizePortfolioContentInput = z.infer<typeof SummarizePortfolioContentInputSchema>;

// Output for content summarization
export const SummarizePortfolioContentOutputSchema = z.object({
  summary: z.string().describe('A concise and impactful summary (2-3 sentences) of the provided content.'),
});
export type SummarizePortfolioContentOutput = z.infer<typeof SummarizePortfolioContentOutputSchema>;

// Define the prompt for project summarization
const projectSummaryPrompt = ai.definePrompt({
  name: 'projectSummaryPrompt',
  input: { schema: ProjectSummaryInputSchema },
  output: { schema: SummarizePortfolioContentOutputSchema },
  prompt: `You are an AI assistant for a personal portfolio website. Your task is to generate a concise and impactful description for a project, maintaining a relaxed yet professional tone ("santai kreatif"). Focus on key achievements, technologies used, and the problems solved. Generate the summary in natural Indonesian.

Project Title: {{{title}}}
Detailed Description: {{{description}}}
Tech Stack: {{#each techStack}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Problems Solved: {{{problemsSolved}}}
Your Role: {{{role}}}
Key Achievements/Impact: {{#each impact}}- {{{this}}}
{{/each}}

Please generate a 2-3 sentence summary for this project in natural Indonesian.`,
});

// Define the prompt for blog post summarization
const blogSummaryPrompt = ai.definePrompt({
  name: 'blogSummaryPrompt',
  input: { schema: BlogSummaryInputSchema },
  output: { schema: SummarizePortfolioContentOutputSchema },
  prompt: `You are an AI assistant for a personal portfolio website. Your task is to generate a brief summary for a blog post, maintaining a relaxed yet professional tone ("santai kreatif"). Focus on the main topic and key takeaways. Generate the summary in natural Indonesian.

Blog Post Title: {{{title}}}
Blog Post Content: {{{content}}}

Please generate a 2-3 sentence summary for this blog post in natural Indonesian.`,
});


export async function summarizePortfolioContent(
  input: SummarizePortfolioContentInput
): Promise<SummarizePortfolioContentOutput> {
  return summarizePortfolioContentFlow(input);
}

const summarizePortfolioContentFlow = ai.defineFlow(
  {
    name: 'summarizePortfolioContentFlow',
    inputSchema: SummarizePortfolioContentInputSchema,
    outputSchema: SummarizePortfolioContentOutputSchema,
  },
  async (input) => {
    let output;
    if (input.contentType === 'project') {
      const { details } = input;
      output = await projectSummaryPrompt(details);
    } else if (input.contentType === 'blog') {
      const { details } = input;
      output = await blogSummaryPrompt(details);
    } else {
      // This case should ideally not be hit due to discriminatedUnion, but good for type safety
      throw new Error('Unsupported content type for summarization.');
    }
    return output.output!;
  }
);
