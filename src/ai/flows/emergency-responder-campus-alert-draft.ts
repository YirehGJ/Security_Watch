'use server';
/**
 * @fileOverview A Genkit flow for emergency responders to generate drafts for campus-wide alert messages.
 *
 * - emergencyResponderCampusAlertDraft - A function that generates a campus-wide alert message draft.
 * - EmergencyResponderCampusAlertDraftInput - The input type for the emergencyResponderCampusAlertDraft function.
 * - EmergencyResponderCampusAlertDraftOutput - The return type for the emergencyResponderCampusAlertDraft function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EmergencyResponderCampusAlertDraftInputSchema = z.object({
  incidentId: z.string().describe('The unique identifier for the incident.'),
  incidentDescription: z
    .string()
    .describe('A detailed description of the incident.'),
  incidentLocation: z
    .string()
    .describe('The specific location where the incident occurred.'),
  severity: z
    .enum(['ALTO', 'MEDIO', 'BAJO'])
    .describe('The severity level of the incident.'),
  recommendedActions: z
    .array(z.string())
    .describe(
      'A list of recommended immediate actions for campus users, if any.'
    ),
});
export type EmergencyResponderCampusAlertDraftInput = z.infer<
  typeof EmergencyResponderCampusAlertDraftInputSchema
>;

const EmergencyResponderCampusAlertDraftOutputSchema = z.object({
  alertSubject: z.string().describe('The subject line for the campus alert.'),
  alertBody: z
    .string()
    .describe('The main body of the campus alert message.'),
  safetyInstructions: z
    .array(z.string())
    .describe('Specific safety instructions or recommended actions for recipients.'),
  severityLevel: z
    .enum(['ALTO', 'MEDIO', 'BAJO'])
    .describe('The determined severity level of the incident.'),
  targetAudience: z
    .string()
    .describe('The intended audience for this alert (e.g., "All Campus Users", "Students in Building A").'),
});
export type EmergencyResponderCampusAlertDraftOutput = z.infer<
  typeof EmergencyResponderCampusAlertDraftOutputSchema
>;

export async function emergencyResponderCampusAlertDraft(
  input: EmergencyResponderCampusAlertDraftInput
): Promise<EmergencyResponderCampusAlertDraftOutput> {
  return emergencyResponderCampusAlertDraftFlow(input);
}

const generateAlertDraftPrompt = ai.definePrompt({
  name: 'generateAlertDraftPrompt',
  input: { schema: EmergencyResponderCampusAlertDraftInputSchema },
  output: { schema: EmergencyResponderCampusAlertDraftOutputSchema },
  prompt: `You are an AI assistant designed to help emergency responders draft urgent campus-wide alert messages. Your goal is to generate a clear, concise, and actionable alert based on the provided incident details.

Use the following information to draft the alert:

Incident ID: {{{incidentId}}}
Description: {{{incidentDescription}}}
Location: {{{incidentLocation}}}
Severity: {{{severity}}}
Recommended Actions: {{#if recommendedActions}}{{#each recommendedActions}}- {{{this}}}
{{/each}}{{else}}None provided.{{/if}}

Draft an alert message that:
- Clearly states the subject and main body of the alert.
- Includes specific safety instructions or recommended actions.
- Reflects the severity level.
- Identifies the appropriate target audience.

Consider the severity level:
- For 'ALTO' severity: The alert should be extremely urgent, direct, and emphasize immediate danger and necessary actions. Use strong, imperative language.
- For 'MEDIO' severity: The alert should be serious but might allow for more descriptive information, focusing on awareness and precautions.
- For 'BAJO' severity: The alert can be informational, focusing on minor disruptions or general advisories.

Ensure the language is professional and suitable for official campus communication.
`,
});

const emergencyResponderCampusAlertDraftFlow = ai.defineFlow(
  {
    name: 'emergencyResponderCampusAlertDraftFlow',
    inputSchema: EmergencyResponderCampusAlertDraftInputSchema,
    outputSchema: EmergencyResponderCampusAlertDraftOutputSchema,
  },
  async (input) => {
    const { output } = await generateAlertDraftPrompt(input);
    return output!;
  }
);
