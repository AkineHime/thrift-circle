import { Link } from 'react-router-dom';

export const TermsOfServicePage = () => {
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
            Terms of Service
          </h1>
          <p className="text-sm font-medium text-gray-500 mb-8 border-b border-gray-200/50 pb-6">
            Last Updated: June 2026
          </p>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">1. Acceptance of Terms</h2>
              <p>By accessing or using ThriftCircle, you agree to be bound by these Terms of Service. If you do not agree, you may not use the platform.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">2. Eligibility</h2>
              <p>ThriftCircle is exclusively available to currently enrolled students of VIT Vellore with a valid <code className="bg-gray-100 px-1 rounded">@vitstudent.ac.in</code> Google account. Access by any other party is strictly prohibited.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">3. User Responsibilities</h2>
              <p className="mb-2">By using ThriftCircle, you agree to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Provide accurate and complete information in your listings</li>
                <li>Only list items that you have the right to sell or give away</li>
                <li>Not post prohibited items (see Section 5)</li>
                <li>Conduct all transactions honestly and in good faith</li>
                <li>Meet buyers or sellers in safe, public locations on campus</li>
                <li>Update your listing status promptly after a transaction is completed</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">4. Off-Platform Transactions</h2>
              <p>ThriftCircle facilitates connections between buyers and sellers but does not participate in, guarantee, or mediate transactions. All communication, negotiation, and payment occurs entirely off-platform (via WhatsApp, email, or in person). ThriftCircle is not responsible for the outcome of any transaction.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">5. Prohibited Items</h2>
              <p className="mb-2">The following may not be listed on ThriftCircle:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Illegal items or substances</li>
                <li>Counterfeit or stolen goods</li>
                <li>Items that violate VIT Vellore's academic integrity policies</li>
                <li>Weapons of any kind</li>
                <li>Prescription medications</li>
                <li>Copyrighted material without authorisation</li>
                <li>Any item whose sale is prohibited by applicable law</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">6. Listing Rules</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Listings must accurately describe the item's condition</li>
                <li>Images must be of the actual item being listed</li>
                <li>Pricing must be stated honestly</li>
                <li>You may have at most 5 active listings at a time</li>
                <li>Once marked Sold or Archived, a listing and its photos are permanently removed by the end of that day and cannot be recovered</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">7. Contact Information</h2>
              <p>You choose one contact method per listing — email, phone call, WhatsApp, or Instagram. By selecting a method, you acknowledge that value will be displayed to other authenticated VIT students viewing that listing. You are responsible for the accuracy of the contact information you provide.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">8. Intellectual Property</h2>
              <p>All content you post on ThriftCircle (listing text, images) remains your property. By posting, you grant ThriftCircle a limited, non-exclusive licence to display that content on the platform.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">9. Termination</h2>
              <p>We reserve the right to suspend or terminate accounts that violate these Terms, post prohibited content, or engage in fraudulent activity, at our sole discretion and without prior notice.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">10. Disclaimer of Warranties</h2>
              <p>ThriftCircle is provided "as is" without warranties of any kind. We do not guarantee the accuracy of listings, the quality of items, or the conduct of any user.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">11. Limitation of Liability</h2>
              <p>To the maximum extent permitted by law, ThriftCircle and its operators shall not be liable for any damages arising from your use of the platform, including disputes between buyers and sellers, failed transactions, or loss of data.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">12. Changes to Terms</h2>
              <p>We may modify these Terms at any time. Continued use of the platform after modifications constitutes acceptance of the updated Terms.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#26074a] mb-3">13. Contact</h2>
              <p>For terms-related inquiries, contact us at: <strong>thriftcirclevit@gmail.com</strong></p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
