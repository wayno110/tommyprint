import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = "6597603601";
const WHATSAPP_MESSAGE = "Hi! I'm interested in your custom sticker printing services. Can you help me?";

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat popup */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-[#25D366] p-4 flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <svg viewBox="0 0 32 32" className="w-7 h-7 text-[#25D366]" fill="currentColor">
                <path d="M16 0C7.163 0 0 7.163 0 16c0 2.837.739 5.499 2.032 7.812L.112 31.888l8.304-1.896C10.679 31.276 13.259 32 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.165 22.635c-.341.957-1.707 1.75-2.378 1.864-.631.107-1.431.152-2.31-.145-.532-.18-1.216-.42-2.092-.822-3.676-1.686-6.076-5.428-6.261-5.68-.185-.252-1.512-2.01-1.512-3.834 0-1.824.957-2.723 1.296-3.095.341-.371.743-.464 .99-.464.247 0 .495.002.712.013.228.011.534-.087.835.637.341.822 1.159 2.834 1.261 3.038.102.204.17.444.034.716-.136.272-.204.442-.408.68-.204.238-.43.532-.614.714-.204.204-.416.426-.179.835.238.408 1.057 1.744 2.27 2.825 1.561 1.391 2.877 1.824 3.285 2.027.408.204.646.17.884-.102.238-.272 1.023-1.193 1.296-1.603.272-.408.544-.341.918-.204.374.136 2.378 1.121 2.786 1.325.408.204.68.306.782.476.102.17.102.99-.238 1.947z"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-white font-semibold">Tommy Print</h3>
              <p className="text-white/80 text-sm">Typically replies instantly</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Chat body */}
          <div className="p-4 bg-[#ECE5DD] min-h-[120px]">
            <div className="bg-white rounded-lg p-3 shadow-sm max-w-[85%]">
              <p className="text-gray-800 text-sm">
                Hi there! 👋 How can we help you with your custom sticker printing needs today?
              </p>
              <span className="text-xs text-gray-500 mt-1 block">Just now</span>
            </div>
          </div>
          
          {/* CTA */}
          <div className="p-4 bg-white border-t">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#25D366] hover:bg-[#20BD5A] text-white text-center py-3 rounded-full font-medium transition-colors"
            >
              Start Chat
            </a>
          </div>
        </div>
      )}

      {/* Main button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#25D366] hover:bg-[#20BD5A] rounded-full flex items-center justify-center shadow-lg transition-all duration-300 whatsapp-pulse"
        aria-label="Chat on WhatsApp"
      >
        {isOpen ? (
          <X className="w-7 h-7 text-white" />
        ) : (
          <MessageCircle className="w-8 h-8 text-white" />
        )}
      </button>
      
      {/* Tooltip */}
      {!isOpen && (
        <div className="absolute bottom-20 right-0 bg-white px-4 py-2 rounded-lg shadow-lg whitespace-nowrap animate-bounce">
          <span className="text-sm font-medium text-gray-800">Need help? Chat with us!</span>
          <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-white transform rotate-45"></div>
        </div>
      )}
    </div>
  );
}
