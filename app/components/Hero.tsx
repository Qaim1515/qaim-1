import Image from 'next/image';


const Hero: React.FC = () => {
return (
<section className="py-16 bg-gradient-to-r from-amber-100 to-rose-100">
<div className="container mx-auto px-6 flex items-center gap-8">
<div className="flex-1">
<h2 className="text-4xl font-extrabold mb-4">Welcome to Zabardast Restaurant</h2>
<p className="mb-6">Fresh ingredients, loving hands. Come and taste our chef's specialities.</p>
<a href="#menu" className="inline-block px-6 py-3 bg-amber-600 text-white rounded">See Menu</a>
</div>
<div className="hidden md:block w-1/3">
<Image src="/restaurant.jpeg" alt="restaurant" width={600} height={400} className="rounded-lg" />
</div>
</div>
</section>
);
};


export default Hero;