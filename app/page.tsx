import Hero from "./components/Hero";
import MenuCard from "./components/MenuCard";

const sampleMenu = [
  {
    id: "1",
    name: "Signature Biryani",
    desc: "Slow-cooked aromatic biryani.",
    price: "PKR 1200",
    image: "/images/biryani.jpeg",
  },
  {
    id: "2",
    name: "Grilled Chicken",
    desc: "Juicy chicken with herbs.",
    price: "PKR 850",
    image: "/images/chicken.jpeg",
  },
  {
    id: "3",
    name: "Chocolate Lava Cake",
    desc: "Rich and gooey.",
    price: "PKR 450",
    image: "/images/cake.jpeg",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section id="menu" className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-6">Popular Dishes</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {sampleMenu.map((m) => (
            <MenuCard key={m.id} item={m} />
          ))}
        </div>
      </section>
    </>
  );
}
