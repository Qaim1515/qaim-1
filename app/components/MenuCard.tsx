import Image from "next/image";

type MenuItem = {
  id: string;
  name: string;
  desc: string;
  price: string;
  image: string; // 👈 add this line
};

const MenuCard: React.FC<{ item: MenuItem }> = ({ item }) => {
  return (
    <div className="border rounded-lg p-4 bg-white">
      <Image
        src={item.image}
        alt={item.name}
        width={300}
        height={200}
        className="rounded mb-3"
      />
      <h3 className="font-semibold text-lg">{item.name}</h3>
      <p className="text-sm text-gray-600">{item.desc}</p>
      <div className="mt-3 font-bold">{item.price}</div>
    </div>
  );
};

export default MenuCard;
