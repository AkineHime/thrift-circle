import { Link } from 'react-router-dom';

export const FAQPage = () => {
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
          <h1 className="text-4xl font-extrabold tracking-tight text-[#26074a] sm:text-5xl mb-8">
            Frequently Asked Questions
          </h1>

          <div className="space-y-10 text-gray-700 leading-relaxed">

            {/* Section: Getting Started */}
            <section>
              <h2 className="text-2xl font-extrabold text-[#380b6e] mb-6 border-b-2 border-[#380b6e] pb-2">Getting Started</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Who can use Thrift Circle?</h3>
                  <p>Thrift Circle is exclusively for VIT Vellore students. You must sign in with your official <code className="bg-gray-100 px-1 rounded">@vitstudent.ac.in</code> Google account to see seller contact details or post listings. Browsing listings is open to everyone.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Why do you need my phone number?</h3>
                  <p>We ask for it once, before your first listing, purely as a verification step — it is not shown to buyers unless you choose phone or WhatsApp as your contact method (see below). You can update it anytime from your profile page.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">What is the registration number shown on listings?</h3>
                  <p>Your registration number (e.g. 22BCE1234) is automatically read from your Google account name if it appears there. It helps buyers verify they are dealing with a real, identifiable VIT student. It is visible only to other signed-in users.</p>
                </div>
              </div>
            </section>

            {/* Section: Listings */}
            <section>
              <h2 className="text-2xl font-extrabold text-[#380b6e] mb-6 border-b-2 border-[#380b6e] pb-2">Listings</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">What types of listings can I post?</h3>
                  <p>You can post two types: <strong>Sell</strong> (you want to sell the item) or <strong>Free</strong> (you are giving it away at no cost). Lending isn't supported.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How many listings can I have active at once?</h3>
                  <p>Up to 5 active listings at a time. This keeps the browse feed genuinely peer-to-peer rather than a storefront. Mark one sold or archive it to free up a slot.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How long does a listing stay up?</h3>
                  <p>A listing stays active for as long as you leave it active — there's no automatic expiry. Once you mark it Sold or Archive it, it (and its photos) is permanently removed by the end of that same day. We don't keep a history of past listings.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How many photos can I add to a listing?</h3>
                  <p>Up to 4 photos per listing. The first photo is used as the cover image shown in the browse grid. We recommend using clear, well-lit photos of the actual item.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Can I edit a listing after posting?</h3>
                  <p>Yes — title, description, price, condition, category, and your contact method can all be edited from My Listings. Photos can't be changed after posting; delete and repost if you need different photos.</p>
                </div>
              </div>
            </section>

            {/* Section: My Listings */}
            <section>
              <h2 className="text-2xl font-extrabold text-[#380b6e] mb-6 border-b-2 border-[#380b6e] pb-2">My Listings</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">What do the listing statuses mean?</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Active</strong> — your listing is live and visible in the browse feed.</li>
                    <li><strong>Reserved</strong> — you've agreed a deal with a specific buyer and are holding it for them. Still visible, but signals to others it's likely taken.</li>
                    <li><strong>Sold</strong> — the transaction is complete. This is permanent — a sold listing is removed the same day and cannot be re-activated.</li>
                    <li><strong>Archived</strong> — you've taken the listing down without a sale (changed your mind, no longer available, etc). Also removed the same day, but you can flip it back to Active before then if you archived it by mistake.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Why does a sold or archived listing disappear so fast?</h3>
                  <p>Thrift Circle is built for one-off, occasional selling — not a storefront with sales history. Keeping closed listings around indefinitely just adds clutter, so we clear them out (photos included) by the end of the day they're closed.</p>
                </div>
              </div>
            </section>

            {/* Section: Wishlist */}
            <section>
              <h2 className="text-2xl font-extrabold text-[#380b6e] mb-6 border-b-2 border-[#380b6e] pb-2">Wishlist</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">What is the Wishlist for?</h3>
                  <p>The Wishlist lets you save listings you're interested in so you can find them easily later. You can wishlist any listing — including your own.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">What are the two tabs in my Wishlist?</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Other Listings</strong> — listings from other sellers that you've saved. The tab you'll use most as a buyer.</li>
                    <li><strong>My Listings</strong> — your own listings that you've wishlisted, for quick access.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Can other users see my Wishlist?</h3>
                  <p>No. Your Wishlist is completely private and visible only to you when signed in.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">What happens to a wishlisted item once it's sold?</h3>
                  <p>Since sold and archived listings are removed the same day, a wishlisted item simply disappears from your Wishlist once it closes — we don't keep a sold-items history.</p>
                </div>
              </div>
            </section>

            {/* Section: Transactions & Safety */}
            <section>
              <h2 className="text-2xl font-extrabold text-[#380b6e] mb-6 border-b-2 border-[#380b6e] pb-2">Transactions & Safety</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How do I pay for an item?</h3>
                  <p>All payments happen entirely off-platform — cash, UPI, or any method you agree on with the seller. Thrift Circle does not process payments and is never involved in the transaction.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How do I contact a seller?</h3>
                  <p>After signing in, open the listing detail page. Each seller picks one way to be reached — email, phone call, WhatsApp, or Instagram — and it's shown right there as a tappable link.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Is it safe to buy and sell on Thrift Circle?</h3>
                  <p>We recommend meeting in public, well-populated areas on campus (library, food courts, academic blocks). Always verify the item before paying. Thrift Circle connects verified students — the responsibility for a safe handoff lies with both parties.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">What if a seller is being dishonest or listing something prohibited?</h3>
                  <p>Tap <strong>"Report this listing"</strong> on the listing's detail page and tell us what's wrong. Our admins review every report and can remove listings that violate our Terms of Service.</p>
                </div>
              </div>
            </section>

            {/* Section: Account */}
            <section>
              <h2 className="text-2xl font-extrabold text-[#380b6e] mb-6 border-b-2 border-[#380b6e] pb-2">Account</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How do I update my phone number?</h3>
                  <p>Go to your Profile page (accessible from the top navigation bar when signed in). You can update your phone number there at any time.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">How do I delete my account?</h3>
                  <p>Account deletion isn't currently available through the app. Send a deletion request to <strong>thriftcirclevit@gmail.com</strong> from your VIT email address and we'll remove your account and associated data.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Why can I only sign in with Google?</h3>
                  <p>Google Sign-In lets us verify every user holds a valid <code className="bg-gray-100 px-1 rounded">@vitstudent.ac.in</code> account without managing passwords or OTP systems ourselves — more secure, and simpler for you.</p>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};
