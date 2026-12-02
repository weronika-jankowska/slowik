// ekran dotykowy (telefon, tablet) – lżejsze efekty graficzne
export const TOUCH_DEVICE = typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches;

export const glow = (blur: number) => (TOUCH_DEVICE ? 0 : blur);
