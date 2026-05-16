import React from 'react';
import { Instagram } from 'lucide-react';
import virendraImg from '../assets/images/regenerated_image_1778843897994.png';
import mrunalImg from '../assets/images/regenerated_image_1778843902691.png';
import ramImg from '../assets/images/regenerated_image_1778843907400.png';

const teamMembers = [
  {
    name: 'Virendra Walke',
    role: 'Technical Lead & Web Engineer',
    bio: 'Full-stack developer and digital strategist. Former agency consultant with deep expertise in scalable architecture, UI design, and driving digital growth.',
    insta: 'https://www.instagram.com/1ust_for_life',
    image: virendraImg
  },
  {
    name: 'Mrunal Chilurkar',
    role: 'Business Strategy & Client Relations',
    bio: 'Master communicator and 4th-year law student. Manages top-level client negotiations, business operations, and ensures seamless project execution.',
    insta: 'https://www.instagram.com/mrunal_chilurkar',
    image: mrunalImg
  },
  {
    name: 'Ram Chilurkar',
    role: 'Lead Video Editor & Motion Designer',
    bio: 'The creative powerhouse. Handling multiple B2B editing contracts with advanced motion graphic skills that outpace industry veterans.',
    insta: 'https://www.instagram.com/ram_chilurkar',
    image: ramImg
  }
];

export const TeamSection: React.FC = () => {
  return (
    <section className="relative w-full py-32 bg-[#050505]/70 backdrop-blur-sm flex flex-col items-center z-20 overflow-hidden">
      {/* Header */}
      <div className="text-center px-6 mb-16 relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        <span className="text-[#00D9FF] text-sm font-bold tracking-widest uppercase mb-4 block">THE MINDS BEHIND THE MAGIC</span>
        <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] md:leading-tight mb-6 text-center px-4 font-display">
          Meet the Core Team.
        </h2>
        <p className="text-[#A0A8B8] text-base md:text-lg text-center max-w-2xl mb-16 px-6">
          We are a collective of developers, strategists, and creators obsessed with building digital empires.
        </p>
      </div>

      {/* Team Grid / Mobile Carousel */}
      <div 
        className="flex md:grid md:grid-cols-3 gap-8 w-full max-w-7xl mx-auto px-6 overflow-x-auto snap-x snap-mandatory items-center md:items-stretch pb-10 relative z-10 [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {teamMembers.map((member, index) => (
          <div key={index} className="relative w-[85vw] md:w-full shrink-0 snap-center rounded-[2rem] h-[500px] overflow-hidden group">
            {/* Image */}
            <img 
              src={member.image} 
              alt={member.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none"></div>

            {/* Floating Glass Details Card */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#0A0A0F]/70 backdrop-blur-xl border border-white/10 rounded-2xl p-6 transform translate-y-4 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 group-hover:border-[#00D9FF]/50 transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(0,217,255,0.15)] flex flex-col">
              <h3 className="text-white text-2xl font-bold mb-1">{member.name}</h3>
              <p className="text-[#00D9FF] text-xs uppercase tracking-wide font-bold mb-3">{member.role}</p>
              
              <div className="flex items-end justify-between mt-auto">
                <p className="text-[#A0A8B8] text-sm line-clamp-3 leading-relaxed max-w-[85%] pr-4">
                  {member.bio}
                </p>
                <a 
                  href={member.insta}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 hover:bg-[#00D9FF]/10 hover:border-[#00D9FF]/50 transition-colors group/link pb-[1px]"
                  aria-label={`${member.name}'s Instagram`}
                >
                  <Instagram className="w-4 h-4 text-white group-hover/link:text-[#00D9FF] transition-colors" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Swipe Hint */}
      <span className="block md:hidden text-[#A0A8B8] text-sm mt-4 text-center tracking-widest uppercase font-bold animate-pulse">
        Swipe <span className="inline-block translate-y-[2px] ml-1">➔</span>
      </span>
    </section>
  );
};
