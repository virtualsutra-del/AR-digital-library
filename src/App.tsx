import { useState, useEffect, useRef } from 'react';
import { cn } from './utils/cn';

const useIntersectionObserver = (options: any = {}) => {
  const ref: any = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer: any = new IntersectionObserver(([entry]: any) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px', ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return [ref, isVisible];
};

const AnimatedText = ({ text, className = '', delay = 0, emphasis = false }: { text: string, className?: string, delay?: number, emphasis?: boolean }) => {
  const [ref, isVisible] = useIntersectionObserver();
  
  return (
    <span
      ref={ref}
      className={cn(
        'inline-block opacity-0 translate-y-8 transition-all duration-1000 ease-out',
        isVisible && 'opacity-100 translate-y-0',
        emphasis && isVisible && 'text-emerald-600 font-semibold',
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {text}
    </span>
  );
};

const FacilityItem = ({ icon, text, index }: { icon: string, text: string, index: number }) => {
  const [ref, isVisible] = useIntersectionObserver();
  
  return (
    <div
      ref={ref}
      className={cn(
        'flex items-center gap-4 p-4 rounded-xl bg-white/50 backdrop-blur-sm opacity-0 translate-x-[-20px] transition-all duration-700 ease-out hover:bg-white/80 hover:shadow-lg',
        isVisible && 'opacity-100 translate-x-0'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <span className="text-2xl flex-shrink-0">{icon}</span>
      <span className="text-slate-700 font-medium">{text}</span>
    </div>
  );
};

const PricingCard = ({ hours, price, features = [], highlight = false }: { hours: string, price: string, features?: string[], highlight?: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={cn(
        'relative p-6 rounded-2xl transition-all duration-500 ease-out opacity-0 translate-y-8',
        isVisible && 'opacity-100 translate-y-0',
        highlight 
          ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-300 shadow-xl' 
          : 'bg-white border border-slate-200 shadow-sm hover:shadow-md',
        isHovered && 'scale-[1.02]'
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
          MOST POPULAR
        </div>
      )}
      <div className="text-center">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">{hours} Hours</h3>
        <div className="flex items-baseline justify-center gap-1 mb-4">
          <span className="text-4xl font-bold text-slate-900">₹{price}</span>
        </div>
        {features.length > 0 && (
          <ul className="space-y-2 text-sm text-slate-600">
            {features.map((feature, i) => (
              <li key={i} className="flex items-center justify-center gap-2">
                <span className="text-emerald-500">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div 
        className={cn(
          'absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-500 ease-out rounded-b-2xl',
          isHovered ? 'opacity-100' : 'opacity-50'
        )}
      />
    </div>
  );
};

const ClockAnimation = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-20 h-20 rounded-full border-4 border-slate-700 bg-white shadow-lg">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full origin-bottom w-1 h-6 bg-slate-700 rounded-full" style={{ transform: `translateX(-50%) rotate(${time.getHours() % 12 * 30 + time.getMinutes() * 0.5}deg)` }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full origin-bottom w-0.5 h-8 bg-emerald-600 rounded-full" style={{ transform: `translateX(-50%) rotate(${time.getMinutes() * 6}deg)` }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-slate-800 rounded-full" />
    </div>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1920&q=80')] bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/85 via-slate-900/75 to-slate-900/85" />
      </div>
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="space-y-6 mb-12">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
            <span className="block mb-4">
              <AnimatedText text="Focus Better." delay={300} emphasis />
            </span>
            <span className="block mb-4">
              <AnimatedText text="Study Longer." delay={600} emphasis />
            </span>
            <span className="block">
              <AnimatedText text="Perform Harder." delay={900} emphasis />
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            <AnimatedText 
              text="A calm, disciplined study environment designed for serious students." 
              delay={1200} 
            />
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animation: 'fadeInUp 1s ease-out 1.5s both' }}>
          <a 
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-emerald-600/30 hover:shadow-emerald-500/40 hover:scale-105"
          >
            Book Your Seat
          </a>
          <a 
            href="tel:+919452251066"
            className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
          >
            Call Now
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ animation: 'bounce 2s infinite 2s' }}>
          <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Facilities = () => {
  const facilities = [
    { icon: '🧘', text: 'Calm & Disciplined Environment' },
    { icon: '❄️', text: 'Fully Air-Conditioned Study Rooms' },
    { icon: '🚫', text: 'Zero Disturbance Study Zone' },
    { icon: '🚻', text: 'Separate Washrooms (Girls & Boys)' },
    { icon: '🧹', text: 'Hygienic Space' },
    { icon: '💺', text: 'Comfortable Seating' },
    { icon: '🔐', text: 'Personal Lockers' },
    { icon: '☕', text: 'Lunch & Break Area' },
  ];

  return (
    <section id="facilities" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            <AnimatedText text="World-Class Facilities" />
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Everything you need to focus on your studies
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {facilities.map((facility, index) => (
            <FacilityItem 
              key={index}
              icon={facility.icon}
              text={facility.text}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    { hours: '5', price: '500' },
    { hours: '10', price: '800' },
    { hours: '12', price: '1,000', highlight: true },
    { hours: '15', price: '1,200', features: ['Free Locker', 'Fixed Seat'] },
  ];

  const addons = [
    { name: 'Fixed Seat', price: '₹200', duration: 'one-time' },
    { name: 'Personal Locker', price: '₹100', duration: '/month' },
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            <AnimatedText text="Simple, Transparent Pricing" />
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Choose the plan that fits your study schedule
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan, index) => (
            <PricingCard 
              key={index}
              hours={plan.hours}
              price={plan.price}
              features={plan.features || []}
              highlight={plan.highlight}
            />
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl font-semibold text-slate-800 mb-6 text-center">Add-ons</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {addons.map((addon, index) => (
              <div 
                key={index}
                className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-700">{addon.name}</span>
                  <div className="text-right">
                    <span className="text-lg font-bold text-slate-900">{addon.price}</span>
                    <span className="text-sm text-slate-500">{addon.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Timings = () => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="timings" className="py-24 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            <AnimatedText text="We're Here When You Need Us" />
          </h2>
        </div>

        <div 
          ref={ref}
          className={cn(
            'bg-white/5 backdrop-blur-lg rounded-3xl p-12 border border-white/10 transition-all duration-1000 opacity-0 scale-95',
            isVisible && 'opacity-100 scale-100'
          )}
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="flex flex-col items-center">
              <ClockAnimation />
              <p className="mt-4 text-slate-400 text-sm">Current Time</p>
            </div>
            
            <div className="h-px md:h-24 w-full md:w-px bg-white/20" />
            
            <div className="text-center md:text-left">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                7:00 AM – 10:00 PM
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-400">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="font-medium">Open All 7 Days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="location" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            <AnimatedText text="Find Us Easily" />
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div 
            ref={ref}
            className={cn(
              'bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 border border-emerald-100 transition-all duration-1000 opacity-0 translate-x-[-20px]',
              isVisible && 'opacity-100 translate-x-0'
            )}
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="relative">
                <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-emerald-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Address</h3>
                <p className="text-slate-600 leading-relaxed">
                  Dostpur Road, Shri Ram Colony,<br />
                  Akbarpur, Ambedkar Nagar<br />
                  Uttar Pradesh, India
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-600">
                <span className="text-emerald-600">✓</span>
                <span>Easily accessible from all parts of the city</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <span className="text-emerald-600">✓</span>
                <span>Parking facility available nearby</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <span className="text-emerald-600">✓</span>
                <span>Well-connected by public transport</span>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-square lg:aspect-auto min-h-[300px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3563.123456789012!2d82.6789012!3d26.4567890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDI3JzI0LjQiTiA4MsKwNDAnNDQuMCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="A.R Digital Library Location"
              className="grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-50 to-emerald-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            <AnimatedText text="Ready to Start Your Journey?" />
          </h2>
          <p className="text-slate-600 text-lg">
            Book your seat now and take the first step towards success
          </p>
        </div>

        <div 
          ref={ref}
          className={cn(
            'bg-white rounded-3xl shadow-xl p-8 md:p-12 transition-all duration-1000 opacity-0 translate-y-8',
            isVisible && 'opacity-100 translate-y-0'
          )}
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl">
                <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Call Us</p>
                  <a href="tel:+919452251066" className="text-xl font-bold text-slate-800 hover:text-emerald-600 transition-colors">
                    +91 94522 51066
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-teal-50 rounded-xl">
                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500">WhatsApp Us</p>
                  <a href="https://wa.me/919452251066" target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-slate-800 hover:text-teal-600 transition-colors">
                    +91 94522 51066
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <a 
                href="tel:+919452251066"
                className="block w-full py-4 px-6 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-center transition-all duration-300 shadow-lg shadow-emerald-600/30 hover:shadow-emerald-500/40 hover:scale-105"
              >
                📞 Call Now to Book Seat
              </a>
              <a 
                href="https://wa.me/919452251066"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 px-6 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded-xl text-center transition-all duration-300 shadow-lg shadow-teal-600/30 hover:shadow-teal-500/40 hover:scale-105"
              >
                💬 WhatsApp for Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-emerald-400">A.R Digital Library</h3>
            <p className="text-slate-400">Your partner in academic success. Focus better, study longer, perform harder.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#facilities" className="hover:text-emerald-400 transition-colors">Facilities</a></li>
              <li><a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a></li>
              <li><a href="#timings" className="hover:text-emerald-400 transition-colors">Timings</a></li>
              <li><a href="#location" className="hover:text-emerald-400 transition-colors">Location</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-slate-400 mb-2">Dostpur Road, Shri Ram Colony</p>
            <p className="text-slate-400 mb-2">Akbarpur, Ambedkar Nagar</p>
            <p className="text-emerald-400 font-semibold">+91 94522 51066</p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} A.R Digital Library. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const StickyCTA = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-lg p-4 z-50 md:hidden">
      <div className="flex gap-3">
        <a 
          href="tel:+919452251066"
          className="flex-1 py-3 bg-emerald-600 text-white font-semibold rounded-xl text-center shadow-lg"
        >
          📞 Call Now
        </a>
        <a 
          href="https://wa.me/919452251066"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 bg-teal-600 text-white font-semibold rounded-xl text-center shadow-lg"
        >
          💬 WhatsApp
        </a>
      </div>
    </div>
  );
};

export function App() {
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e: Event) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href') || '');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <a href="#hero" className="text-xl font-bold text-white">
              <span className="text-emerald-400">A.R</span> Digital Library
            </a>
            <div className="hidden md:flex items-center gap-8">
              <a href="#facilities" className="text-slate-300 hover:text-emerald-400 transition-colors text-sm font-medium">Facilities</a>
              <a href="#pricing" className="text-slate-300 hover:text-emerald-400 transition-colors text-sm font-medium">Pricing</a>
              <a href="#timings" className="text-slate-300 hover:text-emerald-400 transition-colors text-sm font-medium">Timings</a>
              <a href="#location" className="text-slate-300 hover:text-emerald-400 transition-colors text-sm font-medium">Location</a>
              <a href="#contact" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors text-sm font-medium">
                Book Seat
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Facilities />
        <Pricing />
        <Timings />
        <Location />
        <Contact />
      </main>

      <Footer />
      <StickyCTA />

      <div className="h-20 md:hidden" />

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          40% {
            transform: translateX(-50%) translateY(-10px);
          }
          60% {
            transform: translateX(-50%) translateY(-5px);
          }
        }
      `}</style>
    </div>
  );
}
