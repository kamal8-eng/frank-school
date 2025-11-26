function Contact() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 min-h-[80vh]">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact School Admin</h2>
      <p className="text-gray-500 mb-2">
        For any questions or issues, you can reach out to the school administration.
      </p>
      <ul className="text-gray-700 space-y-2">
        <li><strong>Email:</strong> admin@schoolportal.com</li>
        <li><strong>Phone:</strong> +123 456 7890</li>
        <li><strong>Office:</strong> Room 101, Main Building</li>
      </ul>
    </div>
  );
}

export default Contact;
