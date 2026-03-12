import { config } from 'dotenv';
config();

import '@/ai/flows/emergency-responder-campus-alert-draft.ts';
import '@/ai/flows/emergency-responder-incident-detail-extraction.ts';
import '@/ai/flows/emergency-responder-incident-severity-analysis.ts';