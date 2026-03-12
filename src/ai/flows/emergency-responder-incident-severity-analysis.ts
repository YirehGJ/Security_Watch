'use server';
/**
 * @fileOverview An AI agent that analyzes incident descriptions to determine severity and suggest tactical response protocols.
 *
 * - analyzeIncidentSeverity - A function that analyzes an incident report and suggests a severity level.
 * - AnalyzeIncidentSeverityInput - The input type for the analyzeIncidentSeverity function.
 * - AnalyzeIncidentSeverityOutput - The return type for the analyzeIncidentSeverity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeIncidentSeverityInputSchema = z.object({
  incidentDescription: z
    .string()
    .describe(
      'A detailed description of the incident reported by a user or sensor.'
    ),
});
export type AnalyzeIncidentSeverityInput = z.infer<
  typeof AnalyzeIncidentSeverityInputSchema
>;

const AnalyzeIncidentSeverityOutputSchema = z.object({
  severity: z
    .enum(['Alto', 'Medio', 'Bajo'])
    .describe('The suggested severity level of the incident: Alto (High), Medio (Medium), or Bajo (Low).'),
  analysis: z
    .string()
    .describe(
      'A detailed analysis explaining the suggested severity level, extracting crucial details, and suggesting immediate tactical response protocols.'
    ),
});
export type AnalyzeIncidentSeverityOutput = z.infer<
  typeof AnalyzeIncidentSeverityOutputSchema
>;

export async function analyzeIncidentSeverity(
  input: AnalyzeIncidentSeverityInput
): Promise<AnalyzeIncidentSeverityOutput> {
  return analyzeIncidentSeverityFlow(input);
}

const incidentSeverityPrompt = ai.definePrompt({
  name: 'incidentSeverityPrompt',
  input: {schema: AnalyzeIncidentSeverityInputSchema},
  output: {schema: AnalyzeIncidentSeverityOutputSchema},
  prompt: `You are an expert incident analyst for an emergency response team named Sentinel Campus. Your task is to analyze incident descriptions, determine their severity, extract crucial details, and suggest immediate tactical response protocols.

Based on the following incident description, assign one of the following severity levels: 'Alto' (High), 'Medio' (Medium), or 'Bajo' (Low). Provide a detailed analysis supporting your severity assessment. Also, extract any critical information such as location, number of people involved, type of emergency (e.g., fire, medical, security threat), and suggest initial response actions an emergency responder should take.

Incident Description: {{{incidentDescription}}}

Consider the following guidelines for severity:
- 'Alto': Immediate threat to life, serious injury, large-scale property damage, active security breach, or widespread danger.
- 'Medio': Potential for harm or damage, minor injuries, localized issues, or situations requiring timely but not immediate intervention.
- 'Bajo': Non-urgent issues, minor inconveniences, or situations that can be addressed without immediate emergency response.
`,
});

const analyzeIncidentSeverityFlow = ai.defineFlow(
  {
    name: 'analyzeIncidentSeverityFlow',
    inputSchema: AnalyzeIncidentSeverityInputSchema,
    outputSchema: AnalyzeIncidentSeverityOutputSchema,
  },
  async (input) => {
    const {output} = await incidentSeverityPrompt(input);
    return output!;
  }
);
