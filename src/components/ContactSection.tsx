import { MessageCircle, Phone, Youtube, ShieldAlert, Award, Compass, HelpCircle, Mail, Globe } from 'lucide-react';

interface ContactSectionProps {
  adminWhatsApp: string;
}

export default function ContactSection({ adminWhatsApp }: ContactSectionProps) {
  // Let's create an elegant list of tournament support networks
  const contactLinks = [
    {
      id: 'wa',
      name: 'WHATSAPP OFFICIAL HELPDESK',
      bengaliName: 'হোয়াটসঅ্যাপ হেল্পলাইন',
      detail: `+${adminWhatsApp}`,
      icon: <Phone className="w-6 h-6 text-green-500 animate-pulse" />,
      actionText: 'START CHAT',
      actionUrl: `https://wa.me/${adminWhatsApp}?text=Hi%20DH%20Tournament%20Organizers!%20I%20have%2520a%2520question%2520about%2520the%2520current%2520FreeFire%2520Tournament.`,
      color: 'hover:border-green-500/30 shadow-green-950/10 hover:bg-green-950/5',
      badge: '24/7 SUPPORT',
      badgeColor: 'bg-green-950/50 text-green-400 border-green-800/40',
    },
    {
      id: 'yt',
      name: 'DH ESPORTS YT CHANNEL',
      bengaliName: 'ইউটিউব লাইভ স্ট্রিম',
      detail: '@dh.ff.2026',
      icon: <Youtube className="w-6 h-6 text-red-500" />,
      actionText: 'SUBSCRIBE',
      actionUrl: 'https://www.youtube.com/@dh.ff.2026',
      color: 'hover:border-red-500/30 shadow-red-950/10 hover:bg-red-950/5',
      badge: 'LIVE STREAM',
      badgeColor: 'bg-red-950/50 text-red-400 border-red-800/40',
    },
    {
      id: 'em',
      name: 'OFFICIAL INQUIRIES EMAIL',
      bengaliName: 'ইমেইল যোগাযোগ',
      detail: 'supportbox.web@gmail.com',
      icon: <Mail className="w-6 h-6 text-blue-400" />,
      actionText: 'WRITE EMAIL',
      actionUrl: 'mailto:supportbox.web@gmail.com',
      color: 'hover:border-blue-500/30 shadow-blue-950/10 hover:bg-blue-950/5',
      badge: 'STAY TUNED',
      badgeColor: 'bg-blue-950/50 text-blue-400 border-blue-800/30',
    },
  ];

  return (
    <div id="contact-info-section" className="space-y-8 relative z-20">
      <div className="text-center">
        <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-game-accent uppercase bg-zinc-900 px-3 py-1 border border-zinc-850 rounded-full">
          ☎️ DH Assistance ☎️
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight uppercase mt-3">
          CONTACT & HELPDESK
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-xl mx-auto font-sans">
          টুর্নামেন্ট নিয়ে যেকোনো প্রশ্ন, পেমেন্ট সংক্রান্ত তথ্য, অথবা স্পন্সরশিপের জন্য যোগাযোগ করুন!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {contactLinks.map((item) => (
          <div
            key={item.id}
            className={`bg-zinc-950/80 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between items-start transition-all duration-300 shadow-xl ${item.color}`}
          >
            <div className="w-full space-y-4">
              <div className="flex justify-between items-start w-full">
                <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                  {item.icon}
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold font-mono border ${item.badgeColor}`}>
                  {item.badge}
                </span>
              </div>

              <div>
                <span className="text-[9px] font-mono text-zinc-500 tracking-wider block uppercase">
                  {item.bengaliName}
                </span>
                <h4 className="text-sm font-black font-display text-white tracking-wider mt-0.5 uppercase">
                  {item.name}
                </h4>
                <p className="text-zinc-400 text-xs font-sans mt-1.5 truncate">
                  {item.detail}
                </p>
              </div>
            </div>

            <div className="w-full pt-6">
              <a
                id={`btn-contact-${item.id}`}
                href={item.actionUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 bg-zinc-900 hover:bg-white hover:text-black font-display font-bold text-xs tracking-widest uppercase rounded-xl border border-zinc-800 transition-all duration-200 text-center block cursor-pointer"
              >
                {item.actionText}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Embedded FAQ Quick help section */}
      <div className="bg-zinc-950/40 border border-zinc-900/60 p-6 sm:p-8 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-3">
          <h3 className="text-lg font-black font-display text-white tracking-widest uppercase flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-game-red" />
            NEED INSTANT ANSWERS?
          </h3>
          <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed">
            ম্যাচের সঠিক স্লট টাইম এবং কাস্টম রুমের পাসওয়ার্ড ম্যাচ শুরু হওয়ার ১৫ মিনিট আগে আমাদের অফিসিয়াল হোয়াটসঅ্যাপ গ্রুপের মাধ্যমে জানিয়ে দেওয়া হবে। হোয়াটসঅ্যাপ এর মাধ্যমে যেকোনো সমস্যা সমাধান করতে পারবেন।
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
          <a
            id="btn-faq-whatsapp-group"
            href="https://chat.whatsapp.com/IgmWoWyEu1fF4E5OobYLiP?s=cl&p=a&ilr=4"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white font-display font-black text-xs tracking-widest uppercase rounded-xl shadow-lg hover:shadow-green-950/20 transition-all duration-150 inline-flex items-center justify-center gap-2 cursor-pointer border border-green-500/20"
          >
            <MessageCircle className="w-4 h-4 fill-white/10" />
            JOIN WHATSAPP GROUP
          </a>
        </div>
      </div>
    </div>
  );
}
