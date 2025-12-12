export type PropertyCardVariant = "small" | "large";


export interface PropertyCardProps {
image: string;
title: string;
price: string | number;
ctaLabel?: string;
onCtaClick?: () => void;
variant?: PropertyCardVariant;
className?: string;
}