export const config = {
  /** 0 in admin = unlimited; new clients get this default cap */
  defaultMonthlyVisualizationLimit: 150,
  maxImageSizeBytes: 10 * 1024 * 1024,
  acceptedImageTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'] as const,
  maxSamples: 2,
  showFreeSamples: process.env.NEXT_PUBLIC_SHOW_FREE_SAMPLES === 'true',
  parentOrigin: process.env.NEXT_PUBLIC_PARENT_ORIGIN ?? '*',
  parentWebsiteUrl: process.env.NEXT_PUBLIC_PARENT_WEBSITE_URL ?? '',
  /** gpt-image-1.5 is retired (Dec 2026); use gpt-image-2.6-sunburst for kitchen edits */
  openAiModel: process.env.OPENAI_IMAGE_MODEL ?? 'gpt-image-2.6-sunburst',
  openAiImageQuality: (process.env.OPENAI_IMAGE_QUALITY ?? 'medium') as
    | 'low'
    | 'medium'
    | 'high'
    | 'auto',
  openAiInputFidelity: (process.env.OPENAI_INPUT_FIDELITY ?? 'high') as 'low' | 'high',
} as const;

export function isAcceptedImageType(type: string): type is (typeof config.acceptedImageTypes)[number] {
  return (config.acceptedImageTypes as readonly string[]).includes(type);
}
