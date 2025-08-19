import React from "react";

function App() {
  const waNumber = "919800081110"; // Bino WhatsApp number
  
  const waLink = `https://api.whatsapp.com/send/?phone=919800081110&text=Hi+Bino%21+I%27m+looking+for...&type=phone_number&app_absent=0`;

  const handleShare = async () => {
    const shareData = {
      title: "Find Anything. Text Bino.",
      text: "No app needed. Just WhatsApp Bino and get offers from verified vendors.",
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center justify-center p-6">
      <header className="max-w-3xl text-center">
        <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight">
          Find Anything.<br />
          Text <span className="text-blue-400">Bino</span> on WhatsApp.
        </h1>
        <p className="mt-4 text-gray-400 text-lg">
          No app. Just chat. Describe what you need and get instant offers from verified vendors.
        </p>
        <div className="mt-6 flex flex-wrap gap-4 justify-center">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-2xl shadow"
          >
            Open WhatsApp →
          </a>
          <button
            onClick={handleShare}
            className="border border-gray-600 text-white font-bold py-3 px-6 rounded-2xl shadow hover:bg-gray-800"
          >
            Share this
          </button>
        </div>
        <div className="mt-8 flex flex-col items-center gap-3 bg-gray-800 border border-gray-700 p-4 rounded-2xl">
          <img
            src="/assets/qr.png"
            alt="Scan to WhatsApp Bino"
            className="w-32 h-32 rounded"
          />
          <p className="text-gray-400 text-sm">Scan to start chat with Bino</p>
          <code className="text-xs text-gray-500">wa.me/{waNumber}</code>
        </div>
        <p className="mt-6 text-xs text-gray-400">
          Try: "Airport transfer at 6am, Hebbal → BLR", "AC repair in Koramangala",
          "2BHK packers this weekend", "Birthday cake - eggless - HSR".
        </p>
      </header>

      <section className="mt-12 grid md:grid-cols-3 gap-6 max-w-4xl w-full">
        <div className="bg-gray-800 border border-gray-700 p-5 rounded-2xl">
          <h3 className="font-bold mb-2">Why this?</h3>
          <p className="text-sm text-gray-300">
            People don't know you can literally <em>just WhatsApp</em> and get offers.
            This page is a tiny awareness booster you can share in communities, bios, and stories.
          </p>
        </div>
        <div className="bg-gray-800 border border-gray-700 p-5 rounded-2xl">
          <h3 className="font-bold mb-2">Auto-tag referrals</h3>
          <p className="text-sm text-gray-300">
            The WhatsApp button can carry lightweight tags so Bino can attribute conversations
            back to this campaign.
          </p>
        </div>
        <div className="bg-gray-800 border border-gray-700 p-5 rounded-2xl">
          <h3 className="font-bold mb-2">Event-ready</h3>
          <p className="text-sm text-gray-300">
            Drop this link on posters or event screens. The QR code opens WhatsApp with a
            prefilled message, so discovery is just one tap away.
          </p>
        </div>
      </section>

      <footer className="mt-12 text-gray-500 text-sm">
        Made for Bino's bonus screen — by Junaid. 
      </footer>
    </div>
  );
}

export default App;
