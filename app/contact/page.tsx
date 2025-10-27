export default function Contact() {
return (
<section className="container mx-auto px-6 py-16">
<h2 className="text-3xl font-bold mb-4">Contact</h2>
<p className="mb-6">Call us at: <strong>+92 300 1234567</strong></p>
<form className="max-w-md">
<label className="block mb-2">Name</label>
<input className="w-full mb-3 p-2 border rounded" />
<label className="block mb-2">Message</label>
<textarea className="w-full mb-3 p-2 border rounded" rows={4} />
<button type="button" className="px-4 py-2 bg-amber-600 text-white rounded">Send</button>
</form>
</section>
);
}