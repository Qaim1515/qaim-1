import Link from 'next/link';


const Header: React.FC = () => {
return (
<header className="bg-white shadow">
<div className="container mx-auto px-6 py-4 flex items-center justify-between">
<h1 className="text-2xl font-bold">Zabardast</h1>
<nav>
<ul className="flex gap-6">
<li><Link href="/">Home</Link></li>
<li><Link href="/about">About</Link></li>
<li><Link href="/contact">Contact</Link></li>
</ul>
</nav>
</div>
</header>
);
};


export default Header;