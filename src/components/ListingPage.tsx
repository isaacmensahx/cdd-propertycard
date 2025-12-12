import PropertyCard from "./PropertyCard";
import house1 from "../imgs/house1.jpg";
import house2 from "../imgs/house2.jpg";
import house3 from "../imgs/house3.jpg";
import house4 from "../imgs/house4.jpg";


export default function ListingPage() {
return (
<div className="grid grid-cols-4 gap-6 p-8">
<PropertyCard
variant="small"
image={house1}
title="Modern Loft"
price="320,000"
/>
<PropertyCard
variant="small"
image={house2}
title="Suburban Home"
price="450,000"
/>
<PropertyCard
variant="small"
image={house3}
title="Studio Apartment"
price="210,000"
/>
<PropertyCard
variant="small"
image={house4}
title="Cozy Cottage"
price="210,000"
/>
</div>
);
}