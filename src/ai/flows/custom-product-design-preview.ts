'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a live preview of a custom design on a product.
 *
 * - customProductDesignPreview - A function that handles the generation of the product preview.
 * - CustomProductDesignPreviewInput - The input type for the customProductDesignPreview function.
 * - CustomProductDesignPreviewOutput - The return type for the customProductDesignPreview function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CustomProductDesignPreviewInputSchema = z.object({
  designImage: z
    .string()
    .describe(
      "A custom design image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  productType: z
    .string()
    .describe('The type of product (e.g., "t-shirt", "mug") on which to preview the design.'),
});
export type CustomProductDesignPreviewInput = z.infer<typeof CustomProductDesignPreviewInputSchema>;

const CustomProductDesignPreviewOutputSchema = z.object({
  previewImage: z
    .string()
    .describe(
      "A data URI of the generated product image with the custom design applied. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type CustomProductDesignPreviewOutput = z.infer<typeof CustomProductDesignPreviewOutputSchema>;

const customProductDesignPreviewPrompt = ai.definePrompt({
  name: 'customProductDesignPreviewPrompt',
  input: { schema: CustomProductDesignPreviewInputSchema },
  output: { schema: CustomProductDesignPreviewOutputSchema },
  model: 'googleai/gemini-2.5-flash-image',
  config: {
    responseModalities: ['TEXT', 'IMAGE'], // Requesting both text and image for flexibility, though primarily using image.
  },
  prompt: `Generate a realistic image of a {{productType}} with the provided design applied to it. The design should be clearly visible and integrated naturally onto the product as if it was printed or etched. Ensure the lighting and perspective are natural for a product photo.\n\n{{media url=designImage}}`,
});

const customProductDesignPreviewFlow = ai.defineFlow(
  {
    name: 'customProductDesignPreviewFlow',
    inputSchema: CustomProductDesignPreviewInputSchema,
    outputSchema: CustomProductDesignPreviewOutputSchema,
  },
  async (input) => {
    const { media } = await customProductDesignPreviewPrompt(input);

    if (!media) {
      throw new Error('No image was generated for the product preview.');
    }

    return {
      previewImage: media.url,
    };
  }
);

export async function customProductDesignPreview(
  input: CustomProductDesignPreviewInput
): Promise<CustomProductDesignPreviewOutput> {
  return customProductDesignPreviewFlow(input);
}
