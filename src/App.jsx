import {
  Building2,
  ChevronRight,
  CreditCard,
  MessageCircle,
  Moon,
  QrCode,
  Send,
  Sun,
  Users,
  Wallet,
} from "lucide-react";
import { useState } from "react";

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Mengatur mode gelap/terang
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Data Social & Contact Links
  const links = [
    {
      title: "Chat WhatsApp Admin",
      url: "https://wa.me/6285655207366",
      icon: <MessageCircle className="w-5 h-5" />,
      color: "bg-green-500",
      description: "Fast Response",
    },
    {
      title: "Grup WhatsApp",
      url: "https://chat.whatsapp.com/KMQdu9m2PwxHg5yZh4kpts",
      icon: <Users className="w-5 h-5" />,
      color: "bg-green-600",
      description: "Gabung komunitas kami",
    },
    {
      title: "Channel WhatsApp",
      url: "https://whatsapp.com/channel/0029Vb729SoAO7RJ5dZS5B0G",
      icon: <MessageCircle className="w-5 h-5" />,
      color: "bg-teal-600",
      description: "Info update terbaru",
    },
    {
      title: "Chat Telegram",
      url: "https://t.me/+6285655207366",
      icon: <Send className="w-5 h-5" />,
      color: "bg-blue-500",
      description: "Hubungi via Telegram",
    },
    {
      title: "Grup Telegram",
      url: "https://t.me/gopretstudio_group",
      icon: <Users className="w-5 h-5" />,
      color: "bg-blue-600",
      description: "@gopretstudio_group",
    },
    {
      title: "Channel Telegram",
      url: "https://t.me/gopretstudio_channel",
      icon: <Send className="w-5 h-5" />,
      color: "bg-blue-700",
      description: "@gopretstudio_channel",
    },
  ];

  // Data Pembayaran
  const payments = [
    { name: "SeaBank", type: "Bank" },
    { name: "Blu BCA", type: "Bank" },
    { name: "Superbank", type: "Bank" },
    { name: "Krom", type: "Bank" },
    { name: "DANA", type: "E-Wallet" },
    { name: "ShopeePay", type: "E-Wallet" },
    { name: "QRIS", type: "QR Code" },
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans ${isDarkMode ? "bg-slate-900 text-white" : "bg-gray-50 text-slate-800"}`}
    >
      {/* Background Decoration */}
      <div
        className={`fixed inset-0 pointer-events-none opacity-30 ${isDarkMode ? "bg-linear-to-br from-purple-900 to-slate-900" : "bg-linear-to-br from-blue-100 to-purple-100"}`}
      ></div>

      <div className="relative max-w-md mx-auto min-h-screen shadow-2xl overflow-hidden flex flex-col">
        {/* Navbar / Header Controls */}
        <div className="flex justify-between items-center p-4 z-10">
          <div className="text-sm font-semibold opacity-70 tracking-widest">
            GOPRET STUDIO
          </div>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all duration-300 ${isDarkMode ? "bg-slate-800 hover:bg-slate-700 text-yellow-400" : "bg-white hover:bg-gray-100 text-slate-600 shadow-sm"}`}
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Profile Section */}
        <div className="flex flex-col items-center pt-6 pb-8 px-4 z-10 text-center">
          <div
            className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 shadow-lg transform transition-transform hover:scale-105 ${isDarkMode ? "bg-linear-to-tr from-blue-500 to-purple-600" : "bg-linear-to-tr from-blue-400 to-purple-500"}`}
          >
            {/* Placeholder Logo - Ganti dengan <img> jika ada logo */}
            <span className="text-4xl font-bold text-white">GS</span>
          </div>
          <h1 className="text-2xl font-bold mb-1">Gopret Studio</h1>
          <p
            className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}
          >
            Solusi Digital & Jasa Terpercaya
          </p>
        </div>

        {/* Links Section */}
        <div className="flex-1 px-5 pb-8 space-y-4 z-10">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center p-3 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg border ${
                isDarkMode
                  ? "bg-slate-800/80 border-slate-700 hover:bg-slate-800"
                  : "bg-white border-white hover:border-blue-100 shadow-sm"
              }`}
            >
              <div
                className={`p-3 rounded-xl mr-4 text-white shadow-md ${link.color}`}
              >
                {link.icon}
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-base">{link.title}</h3>
                <p
                  className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}
                >
                  {link.description}
                </p>
              </div>
              <ChevronRight
                className={`w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity ${isDarkMode ? "text-slate-400" : "text-slate-400"}`}
              />
            </a>
          ))}

          {/* Payment Section */}
          <div
            className={`mt-10 p-5 rounded-3xl border ${
              isDarkMode
                ? "bg-slate-800/50 border-slate-700"
                : "bg-white/60 border-white shadow-sm"
            } backdrop-blur-md`}
          >
            <div className="flex items-center justify-center gap-2 mb-6 opacity-80">
              <CreditCard size={18} />
              <h2 className="font-bold text-center tracking-wide uppercase text-sm">
                Metode Pembayaran
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {payments.map((payment, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-colors ${
                    isDarkMode
                      ? "bg-slate-900 border-slate-700 hover:border-slate-500"
                      : "bg-white border-slate-100 hover:border-blue-200"
                  }`}
                >
                  <div
                    className={`mb-1 ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}
                  >
                    {payment.name === "QRIS" ? (
                      <QrCode size={20} />
                    ) : payment.type === "Bank" ? (
                      <Building2 size={20} />
                    ) : (
                      <Wallet size={20} />
                    )}
                  </div>
                  <span className="font-bold text-sm">{payment.name}</span>
                  <span className="text-[10px] opacity-60 uppercase tracking-wider">
                    {payment.type}
                  </span>
                </div>
              ))}
            </div>
            <p
              className={`text-center text-xs mt-6 italic ${isDarkMode ? "text-slate-500" : "text-slate-400"}`}
            >
              Konfirmasi pembayaran ke Admin WhatsApp
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 text-center z-10">
          <p
            className={`text-xs ${isDarkMode ? "text-slate-500" : "text-slate-400"}`}
          >
            &copy; {new Date().getFullYear()} Gopret Studio. All rights
            reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
