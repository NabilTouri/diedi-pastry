'use server';
/**
 * @fileOverview Validates dessert image quality and dimensions.
 *
 * - optimizeDessertImageQuality - A function that checks if a dessert image meets the required quality and dimension standards.
 * - OptimizeDessertImageQualityInput - The input type for the optimizeDessertImageQuality function.
 * - OptimizeDessertImageQualityOutput - The return type for the optimizeDessertImageQuality function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeDessertImageQualityInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a dessert, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type OptimizeDessertImageQualityInput = z.infer<typeof OptimizeDessertImageQualityInputSchema>;

const OptimizeDessertImageQualityOutputSchema = z.object({
  isAppropriate: z
    .boolean()
    .describe('Whether the image meets the required quality and dimension standards.'),
  feedback: z
    .string()
    .describe('Feedback on the image quality and dimensions, if it is not appropriate.'),
});
export type OptimizeDessertImageQualityOutput = z.infer<typeof OptimizeDessertImageQualityOutputSchema>;

export async function optimizeDessertImageQuality(
  input: OptimizeDessertImageQualityInput
): Promise<OptimizeDessertImageQualityOutput> {
  return optimizeDessertImageQualityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeDessertImageQualityPrompt',
  input: {schema: OptimizeDessertImageQualityInputSchema},
  output: {schema: OptimizeDessertImageQualityOutputSchema},
  prompt: `You are an expert photographer specializing in food photography. You are responsible for ensuring that the dessert images meet the required quality and dimension standards.

You will check the quality and dimensions of the image and provide feedback on whether it is appropriate for the website. If it is not appropriate, you will provide feedback on how to improve the image.

Consider these requirements:

- Minimum resolution: 1024x768 pixels
- Good lighting and focus
- No blur or artifacts
- Centered composition

Analyze the following image:

{{media url=photoDataUri}}
`,
});

const optimizeDessertImageQualityFlow = ai.defineFlow(
  {
    name: 'optimizeDessertImageQualityFlow',
    inputSchema: OptimizeDessertImageQualityInputSchema,
    outputSchema: OptimizeDessertImageQualityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
