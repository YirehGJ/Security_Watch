'use server';
/**
 * @fileOverview An AI agent for emergency responders to extract key details from incident reports.
 *
 * - emergencyResponderIncidentDetailExtraction - A function that extracts incident details.
 * - EmergencyResponderIncidentDetailExtractionInput - The input type for the extraction function.
 * - EmergencyResponderIncidentDetailExtractionOutput - The return type for the extraction function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EmergencyResponderIncidentDetailExtractionInputSchema = z.object({
  description: z.string().describe('The detailed description of the incident.'),
});
export type EmergencyResponderIncidentDetailExtractionInput = z.infer<typeof EmergencyResponderIncidentDetailExtractionInputSchema>;

const EmergencyResponderIncidentDetailExtractionOutputSchema = z.object({
  location: z.string().describe('The location where the incident occurred.'),
  incidentType: z.string().describe('The type of incident (e.g., Fire, Medical Emergency, Security Breach).'),
  involvedParties: z.array(z.string()).describe('A list of parties involved in the incident.'),
  severity: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).describe('The determined severity of the incident based on the description.'),
  summary: z.string().describe('A brief summary of the incident details.'),
});
export type EmergencyResponderIncidentDetailExtractionOutput = z.infer<typeof EmergencyResponderIncidentDetailExtractionOutputSchema>;

export async function emergencyResponderIncidentDetailExtraction(input: EmergencyResponderIncidentDetailExtractionInput): Promise<EmergencyResponderIncidentDetailExtractionOutput> {
  return emergencyResponderIncidentDetailExtractionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emergencyResponderIncidentDetailExtractionPrompt',
  input: { schema: EmergencyResponderIncidentDetailExtractionInputSchema },
  output: { schema: EmergencyResponderIncidentDetailExtractionOutputSchema },
  prompt: `You are an expert incident analyst for an emergency response team. Your task is to extract critical information from an incident description and categorize its severity.

Analyze the following incident description and output the location, incident type, involved parties, the severity of the incident (LOW, MEDIUM, HIGH, CRITICAL), and a brief summary.

Incident Description: {{{description}}}`,
});

const emergencyResponderIncidentDetailExtractionFlow = ai.defineFlow(
  {
    name: 'emergencyResponderIncidentDetailExtractionFlow',
    inputSchema: EmergencyResponderIncidentDetailExtractionInputSchema,
    outputSchema: EmergencyResponderIncidentDetailExtractionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
