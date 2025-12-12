import PropertyCard from "../components/PropertyCard";
import featuredImage from "../imgs/featured.jpg";


export default function FeaturedPage() {
return (
<div className="p-8 max-w-3xl mx-auto">
<PropertyCard
variant="large"
image={featuredImage}
title="Beach Villa"
price="1,200,000"
ctaLabel="Explore"
/>
</div>
);
}