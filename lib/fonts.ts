// Bu dosya scaffolder v2 tarafından üretildi — elle düzenleme.
// Typography preset: type-editorial

import { Fraunces } from 'next/font/google';

export const presetFraunces = Fraunces({
  subsets: ["latin","latin-ext"],
  variable: '--font-fraunces',
  weight: ["400","500","600","700"],
  display: 'swap',
});

export const presetFonts = [presetFraunces];

// Legacy compat — scaffolder v1 dosyalarındaki headingFont/bodyFont
// referansları preset font'larına alias'lanır.
export const headingFont = presetFraunces;
export const bodyFont = presetFraunces;
