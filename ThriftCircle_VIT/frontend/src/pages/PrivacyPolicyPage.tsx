import { Link } from 'react-router-dom';

export const PrivacyPolicyPage = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#f5ebff] font-sans pb-16">
      {/* Fixed Background Elements matching LandingPage */}
      <div 
        className="fixed -bottom-[20%] -right-[10%] h-[80vw] w-[80vw] max-h-[1000px] max-w-[1000px] rounded-full opacity-80 blur-[100px] pointer-events-none" 
        style={{ background: 'radial-gradient(circle at bottom right, #380b6e 0%, #5a11a8 50%, transparent 80%)' }}
      ></div>
      <div className="fixed -left-[20%] top-0 h-[600px] w-[600px] rounded-full bg-[#e9d1ff] blur-3xl pointer-events-none"></div>
      <div className="pointer-events-none fixed inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4d0f96 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-12 text-[#150430]">
        <Link to="/" className="inline-flex items-center gap-1 text-sm font-bold text-[#380b6e] hover:text-[#4d0f96] transition-colors mb-8">
          <span aria-hidden="true">&larr;</span> Back to Home
        </Link>
        
        <div className="rounded-3xl bg-white/60 p-8 shadow-[0_8px_32px_rgba(58,32,93,0.05)] backdrop-blur-xl border border-white/50 mb-12 animate-fade-in-up">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#26074a] sm:text-5xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Privacy Policy
          </h1>
          <p className="text-sm font-medium text-gray-500 mb-8 border-b border-gray-200/50 pb-6">
            Last Updated: June 2026
          </p>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">1. Introduction</h2>
              <p>ThriftCircle ("we", "our", "the Platform") is a peer-to-peer marketplace operated exclusively for students of VIT Vellore. This Privacy Policy describes what information we collect, how we use it, and how we protect it. By accessing ThriftCircle, you agree to the practices described in this policy.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">2. Information We Collect</h2>
              <p className="font-semibold text-gray-900 mb-2">Information from Google Sign-In:</p>
              <p className="mb-2">When you sign in with Google, we receive and store the following from your Google account:</p>
              <ul className="list-disc pl-5 mb-4 space-y-1">
                <li>Full name</li>
                <li>Email address (<code className="bg-gray-100 px-1 rounded">@vitstudent.ac.in</code>)</li>
                <li>Profile picture URL</li>
                <li>Your VIT registration number, if it appears in your Google account name (e.g. "Jane Doe 22BCE1234")</li>
              </ul>
              <p className="mb-4">We do not receive or store your Google account password.</p>

              <p className="font-semibold text-gray-900 mb-2">Information you provide:</p>
              <ul className="list-disc pl-5 mb-4 space-y-1">
                <li>Phone number (provided once after first sign-in, used for verification — only shared with buyers if you choose phone or WhatsApp as your listing's contact method)</li>
                <li>Listing content: title, description, price, images, category, condition, and your chosen contact method</li>
              </ul>

              <p className="font-semibold text-gray-900 mb-2">Information collected automatically:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Timestamps of listing creation and status changes</li>
                <li>Wishlist activity (which listings you have saved)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">3. How We Use Your Information</h2>
              <ul className="list-disc pl-5 mb-4 space-y-1">
                <li>To verify your identity as a VIT Vellore student</li>
                <li>To display your registration number and your chosen contact method (email, phone, WhatsApp, or Instagram) to other authenticated users on listing detail pages</li>
                <li>To enable core platform features: posting listings, wishlisting, reporting listings, and managing listing status</li>
                <li>To automatically and permanently remove a listing (and its photos) once you mark it Sold or Archived, by the end of that same day</li>
              </ul>
              <p>We do not use your information for advertising, profiling, or any purpose beyond operating the platform.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">4. Information Visibility</h2>
              <p className="mb-3">Your registration number and your chosen listing contact method are visible <strong>only to authenticated users</strong> who have signed in with a verified <code className="bg-gray-100 px-1 rounded">@vitstudent.ac.in</code> Google account. It is never shown to unauthenticated visitors, and it is never bulk-exposed across the public browse feed — only on a listing's own detail page.</p>
              <p>Your listing content (title, description, images, price) is publicly visible to all visitors, including those who are not signed in.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">5. Data Sharing</h2>
              <p className="mb-3">We do not sell, rent, or trade your personal information to any third party.</p>
              <p className="mb-2">We use the following third-party services to operate the platform:</p>
              <ul className="list-disc pl-5 mb-4 space-y-1">
                <li><strong>Google OAuth</strong> — for authentication and identity verification</li>
                <li><strong>Cloudinary</strong> — for image storage</li>
                <li><strong>MongoDB Atlas</strong> — for database hosting</li>
                <li><strong>Render</strong> — for backend hosting</li>
              </ul>
              <p>Each of these providers has their own privacy policy governing their handling of data.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">6. Data Retention</h2>
              <p>Your account data is retained for as long as your account is active. Listings are retained only while active or reserved — once a listing is marked Sold or Archived, it and its photos are permanently deleted, by the end of that same day, and are not retained for record-keeping.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">7. Your Rights</h2>
              <p>You may request deletion of your account and associated data by contacting us. Upon deletion, your listings, wishlist entries, and personal information will be removed from the platform.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">8. Security</h2>
              <p>We implement reasonable technical measures to protect your data, including JWT-based authentication, server-side domain verification, rate limiting on sensitive endpoints, and encrypted database connections. However, no system is completely secure and we cannot guarantee absolute security.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">9. Changes to This Policy</h2>
              <p>We may update this policy from time to time. Continued use of the platform after changes constitutes acceptance of the updated policy.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">10. Contact</h2>
              <p>For privacy-related inquiries, contact us at: <strong>thriftcirclevit@gmail.com</strong></p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
