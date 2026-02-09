import image1 from '../assets/1.jpeg';
import image2 from '../assets/2.jpeg';
import image3 from '../assets/3.jpeg';
import image4 from '../assets/4.jpeg';

const PrivacyPolicy = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow-md rounded-lg my-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Privacy Policy</h1>

      {/* About Section */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="md:w-2/3">
          <h2 className="text-2xl font-semibold mb-2 text-gray-700">About A Norline</h2>
          <p className="text-gray-600">
            A Norline is a premium menswear brand offering high-quality shirts, hoodies, wedding suits, pants, suits, and polo t-shirts. We are committed to luxurious textures, timeless designs, and excellent customer experience.
          </p>
        </div>
        <div className="md:w-1/3 flex justify-center items-center">
          <img src={image1} 
               alt="Mens Business Suits" 
               className="rounded-lg shadow-lg w-48 h-48 object-cover" />
        </div>
      </div>

      {/* Return & Exchange Section */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="md:w-2/3">
          <h2 className="text-2xl font-semibold mb-2 text-gray-700">Return & Exchange Policy</h2>
          <ul className="list-disc list-inside text-gray-600">
            <li>Returns are accepted within <strong>7 days</strong> from delivery.</li>
            <li>Items must be in original condition with tags attached.</li>
            <li>Exchange offers are available for products of equal or lesser value.</li>
            <li>Refunds are processed via original payment method.</li>
          </ul>
        </div>
        <div className="md:w-1/3 flex justify-center items-center">
          <img src={image2} 
               alt="Mens Casual Shirts" 
               className="rounded-lg shadow-lg w-48 h-48 object-cover" />
        </div>
      </div>

      {/* Payment Methods Section */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="md:w-2/3">
          <h2 className="text-2xl font-semibold mb-2 text-gray-700">Payment Methods</h2>
          <p className="text-gray-600 mb-2">
            We accept multiple payment options for your convenience:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-4">
            <li>Credit/Debit cards (Visa, MasterCard, etc.)</li>
            <li>UPI payments</li>
            <li>Net banking and other secure online methods</li>
          </ul>
          <div className="flex gap-4 mt-4 flex-wrap">
            <span className="inline-block px-3 py-1 bg-blue-600 text-white rounded-md text-sm font-semibold">💳 Visa</span>
            <span className="inline-block px-3 py-1 bg-red-600 text-white rounded-md text-sm font-semibold">💳 Mastercard</span>
            <span className="inline-block px-3 py-1 bg-purple-600 text-white rounded-md text-sm font-semibold">📱 UPI</span>
          </div>
        </div>
        <div className="md:w-1/3 flex justify-center items-center">
          <img src={image3} 
               alt="Mens Pants & Hoodies" 
               className="rounded-lg shadow-lg w-48 h-48 object-cover" />
        </div>
      </div>

      {/* Data Security Section */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="md:w-2/3">
          <h2 className="text-2xl font-semibold mb-2 text-gray-700">Data Security</h2>
          <p className="text-gray-600">
            We implement industry-standard measures to protect your personal information, including encryption and secure servers. Your data is never shared with third parties for marketing purposes.
          </p>
        </div>
        <div className="md:w-1/3 flex justify-center items-center">
          <img src={image4} 
               alt="Mens Formal Wear" 
               className="rounded-lg shadow-lg w-48 h-48 object-cover" />
        </div>
      </div>

      <section className="text-gray-500 text-sm mt-6 text-center">
        <p>&copy; {new Date().getFullYear()} A Norline. All rights reserved.</p>
      </section>
    </div>
  );
};

export default PrivacyPolicy;