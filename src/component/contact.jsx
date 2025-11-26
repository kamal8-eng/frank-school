function Contact() {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 min-h-[80vh]">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">Contact School Admin</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-2 border rounded" />
        <input type="email" placeholder="Your Email" className="w-full p-2 border rounded" />
        <textarea placeholder="Message" className="w-full p-2 border rounded h-32"></textarea>
        <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
