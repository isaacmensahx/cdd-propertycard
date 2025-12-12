import { Card, CardMedia, CardContent, Button, Typography } from "@mui/material";
import clsx from "clsx";
import { FC } from "react";
import { PropertyCardProps } from "./PropertyCard.types";


const PropertyCard: FC<PropertyCardProps> = ({
image,
title,
price,
ctaLabel = "View Details",
onCtaClick,
variant = "large",
className
}) => {
const isSmall = variant === "small";


return (
<Card
className={clsx(
"rounded-2xl shadow-md overflow-hidden transition hover:shadow-lg",
isSmall ? "w-68" : "w-full",
className
)}
>
<CardMedia
component="img"
src={image}
alt={title}
className={clsx(isSmall ? "h-32" : "h-48", "object-cover")}
/>


<CardContent className="space-y-2">
<Typography
variant={isSmall ? "h6" : "h5"}
className="font-semibold text-gray-900"
>
{title}
</Typography>


<Typography className="text-gray-600">${price}</Typography>


<Button
variant="contained"
onClick={onCtaClick}
className={clsx(
"mt-2 normal-case",
isSmall ? "py-1 px-3 text-sm" : "py-2 px-4"
)}
>
{ctaLabel}
</Button>
</CardContent>
</Card>
);
};

export default PropertyCard;