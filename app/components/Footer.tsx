const Footer: React.FC = () => {
return (
<footer className="bg-gray-900 text-gray-200 py-6 mt-12">
<div className="container mx-auto px-6 text-center">
<p>© {new Date().getFullYear()} Zabardast Restaurant. All rights reserved.</p>
</div>
</footer>
);
};


export default Footer;