'use server';
/**
 * @fileOverview This file provides an AI-powered tool to generate or refine engaging headlines and "About Me" summaries for a personal portfolio, maintaining a relaxed yet professional tone in Indonesian.
 *
 * - generatePersonalBrandBio - A function that generates personal branding content.
 * - GeneratePersonalBrandBioInput - The input type for the generatePersonalBrandBio function.
 * - GeneratePersonalBrandBioOutput - The return type for the generatePersonalBrandBio function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePersonalBrandBioInputSchema = z.object({
  currentBio: z.string().optional().describe('Existing "About Me" text to refine or base new content on.'),
  keywords: z.array(z.string()).optional().describe('Keywords describing skills, passions, or unique selling points (e.g., "Next.js", "UI/UX", "problem solver").'),
  targetAudience: z.string().optional().describe('Who the portfolio is aimed at (e.g., "potential employers in tech", "collaborators for creative projects").'),
  desiredTone: z.string().optional().describe('The desired tone for the output, defaults to "santai tapi profesional" (relaxed yet professional).'),
});
export type GeneratePersonalBrandBioInput = z.infer<typeof GeneratePersonalBrandBioInputSchema>;

const GeneratePersonalBrandBioOutputSchema = z.object({
  headline: z.string().describe('An engaging and punchy headline for the hero section.'),
  aboutMeSummary: z.string().describe('A compelling "About Me" summary, 3-4 sentences long, reflecting a relaxed yet professional personal brand.'),
});
export type GeneratePersonalBrandBioOutput = z.infer<typeof GeneratePersonalBrandBioOutputSchema>;

export async function generatePersonalBrandBio(input: GeneratePersonalBrandBioInput): Promise<GeneratePersonalBrandBioOutput> {
  return generatePersonalBrandBioFlow(input);
}

const personalBrandBioPrompt = ai.definePrompt({
  name: 'personalBrandBioPrompt',
  input: { schema: GeneratePersonalBrandBioInputSchema },
  output: { schema: GeneratePersonalBrandBioOutputSchema },
  prompt: `Anda adalah asisten AI yang ahli dalam personal branding untuk portofolio web, dengan fokus pada pengembang dan profesional kreatif. Tugas Anda adalah membuat headline hero section dan ringkasan "About Me" yang menarik dan relevan.

Gunakan gaya bahasa Indonesia yang natural, santai, tapi tetap profesional. Pastikan ringkasan "About Me" sekitar 3-4 kalimat.

Berikut adalah informasi yang bisa Anda gunakan:

{{#if currentBio}}
Teks "About Me" saat ini untuk referensi atau penyempurnaan:
"""
{{{currentBio}}}
"""
{{/if}}

{{#if keywords}}
Kata kunci (skill, passion, keunikan): {{#each keywords}}"{{{this}}}"{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}

{{#if targetAudience}}
Audiens target portofolio: {{{targetAudience}}}
{{/if}}

{{#if desiredTone}}
Nada yang diinginkan: {{{desiredTone}}}
{{else}}
Nada yang diinginkan: santai tapi profesional
{{/if}}

Buatlah satu headline yang punchy untuk bagian hero dan satu ringkasan "About Me" sekitar 3-4 kalimat. Pastikan output dalam format JSON yang valid seperti yang dijelaskan dalam skema output.`,
});

const generatePersonalBrandBioFlow = ai.defineFlow(
  {
    name: 'generatePersonalBrandBioFlow',
    inputSchema: GeneratePersonalBrandBioInputSchema,
    outputSchema: GeneratePersonalBrandBioOutputSchema,
  },
  async (input) => {
    const { output } = await personalBrandBioPrompt(input);
    if (!output) {
      throw new Error('AI failed to generate output.');
    }
    return output;
  }
);
