"use client";

import { useEffect, useState, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import './app.css'; // Ensure your CSS file is correctly imported

gsap.registerPlugin(ScrollTrigger);

export default function Page() {
  const [currentTrainerSlide, setCurrentTrainerSlide] = useState(0);
  const [currentTestimonialSlide, setCurrentTestimonialSlide] = useState(0);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Refs for GSAP animations
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const ecosystemRef = useRef(null);
  const whyWellnexRef = useRef(null);
  const coursesRef = useRef(null);
  const gymTimingRef = useRef(null);
  const classesRef = useRef(null);
  const trainersRef = useRef(null);
  const statsRef = useRef(null);
  const pricingRef = useRef(null);
  const testimonialsRef = useRef(null);
  const contactRef = useRef(null);
  // waitlistRef removed as it was unused
    
  // --- DATA ARRAYS ---
  const trainers = [
    { name: "Ayesha Khan", specialty: "Yoga & Breathwork", bio: "10+ years guiding mindful movement & recovery programs.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80", },
    { name: "Imran Malik", specialty: "Strength Coach", bio: "Specializes in hypertrophy & athletic performance.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80", },
    { name: "Sara Lee", specialty: "Movement Coach", bio: "Mobility specialist & corrective exercise expert.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=80", },
    { name: "Marcus Johnson", specialty: "CrossFit & Functional", bio: "Expert in functional fitness and athletic conditioning.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80", },
    { name: "Zainab Ahmed", specialty: "Nutrition & Wellness", bio: "Holistic nutrition coach with 8+ years experience.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80", },
    { name: "David Chen", specialty: "Dance & Cardio", bio: "High-energy dance fitness instructor with infectious passion.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80", },
  ];

  const testimonials = [
    { quote: "SoulWhispers helped me stay consistent and sane during a difficult season.", author: "Ayesha R.", location: "Karachi", },
    { quote: "GymKey streamlined our front-desk operations and bookings. Game changer!", author: "Imran M.", location: "Lahore", },
    { quote: "Integration with wearables gave us actionable insights into our health.", author: "Zainab K.", location: "Islamabad", },
    { quote: "The trainers on Wellnex are incredibly professional and motivating.", author: "Hassan T.", location: "Karachi", },
    { quote: "Best wellness platform I've used. Privacy-first approach is refreshing.", author: "Fatima S.", location: "Rawalpindi", },
    { quote: "Combining mental wellness with gym management is genius. Love it!", author: "Ali K.", location: "Multan", },
  ];

  const courses = [
      {title: "Level 1: Foundational Strength", description: "Master the fundamental lifts and body mechanics.", duration: "4 Weeks", instructor: "Imran M.", img: "./digi_course_img_1.webp"},
      {title: "Yoga: Deep Flow Series", description: "Advanced Vinyasa and breathwork for flexibility.", duration: "8 Weeks", instructor: "Ayesha K.", img: "./digi_course_img_2.jpg"},
      {title: "HIIT: Max Endurance", description: "High-intensity intervals for rapid cardiovascular gains.", duration: "6 Weeks", instructor: "David C.", img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=500&q=80"},
      {title: "Mindful Eating Mastery", description: "A holistic course on nutrition, habit and diet planning.", duration: "12 Weeks", instructor: "Zainab A.", img: "./digi_course_img_4.webp"},
  ]

  // --- EFFECTS (Full GSAP Implementation) ---
  
  useEffect(() => {
    const handleScroll = () => {
      setHeaderScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Hero section animation
      gsap.fromTo(".hero-content > *", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out", stagger: 0.2, delay: 0.5, scrollTrigger: { trigger: heroRef.current, start: "top 80%", }});
      
      // About Wellnex animation
      gsap.fromTo(aboutRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out", scrollTrigger: { trigger: aboutRef.current, start: "top 80%", }});

      // Ecosystem Cards
      gsap.fromTo(".ecosystem-card", { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.3, ease: "power2.out", scrollTrigger: { trigger: ecosystemRef.current, start: "top 70%", }});
      gsap.fromTo(".ecosystem-feature", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.2, ease: "power1.out", scrollTrigger: { trigger: ecosystemRef.current, start: "top 50%", }});
      
      // Why Wellnex / What's Coming Next
      gsap.fromTo(".why-wellnex-item", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.7, stagger: 0.15, ease: "back.out(1.7)", scrollTrigger: { trigger: whyWellnexRef.current, start: "top 70%", }});

      // Courses Section
      gsap.fromTo(".course-card", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: "power2.out", scrollTrigger: { trigger: coursesRef.current, start: "top 70%", }});
      
      // Classes section animation
      gsap.fromTo(".class-card", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.7, stagger: 0.15, ease: "back.out(1.7)", scrollTrigger: { trigger: classesRef.current, start: "top 70%", }});
      
      // Gym Timing
      gsap.fromTo(gymTimingRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out", scrollTrigger: { trigger: gymTimingRef.current, start: "top 80%", }});

      // Trainers section animation
      gsap.fromTo(".trainer-slide", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power1.out", scrollTrigger: { trigger: trainersRef.current, start: "top 70%", }});
      
      // Stats section animation
      gsap.fromTo(".stat-item", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.2, ease: "power2.out", scrollTrigger: { trigger: statsRef.current, start: "top 70%", }});
      gsap.fromTo(".waitlist-card", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)", scrollTrigger: { trigger: statsRef.current, start: "top 60%", }});

      // Pricing section animation
      gsap.fromTo(".pricing-card", { opacity: 0, y: 30, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.2, ease: "back.out(1.7)", scrollTrigger: { trigger: pricingRef.current, start: "top 70%", }});

      // Testimonials section animation
      gsap.fromTo(".testimonial-slide", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.7)", scrollTrigger: { trigger: testimonialsRef.current, start: "top 70%", }});

      // Contact section animation
      gsap.fromTo(".contact-form > *", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.7, stagger: 0.15, ease: "power1.out", scrollTrigger: { trigger: contactRef.current, start: "top 70%", }});
      gsap.fromTo(".contact-images img", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, ease: "back.out(1.7)", scrollTrigger: { trigger: contactRef.current, start: "top 60%", }});

    }, rootRef);
    return () => ctx.revert();
  }, []);

  // --- SLIDER FUNCTIONS (Corrected Trainer Logic) ---

  const nextTrainerSlide = () => {
    setCurrentTrainerSlide((prev) => (prev + 1) % trainers.length);
  };

  const prevTrainerSlide = () => {
    setCurrentTrainerSlide((prev) => (prev - 1 + trainers.length) % trainers.length);
  };

  const nextTestimonialSlide = () => {
    setCurrentTestimonialSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonialSlide = () => {
    setCurrentTestimonialSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Function to calculate transform based on screen size for the carousel
  const getTrainerTransform = () => {
    let visibleCards = 1; 
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) visibleCards = 3;
      else if (window.innerWidth >= 768) visibleCards = 2;
    }
    // We adjust the slide by the percentage of a single card's width in the visible group
    return `translateX(-${currentTrainerSlide * (100 / visibleCards)}%)`;
  };

  // --- RENDER ---

  return (
    <div ref={rootRef} className="bg-white text-slate-900 min-h-screen">
      
      {/* HEADER */}
      <header
        // FIX: Replaced non-standard 'z-60' with standard 'z-50' for Tailwind compatibility.
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerScrolled ? "bg-white/95 shadow-lg border-b border-purple-200" : "bg-white/70 border-b border-purple-100"} backdrop-blur-md`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-purple-400 to-green-400 flex items-center justify-center text-white font-bold text-lg">
              W
            </div>
            <div>
              <div className="font-bold text-lg text-slate-900">Wellnex</div>
              <div className="text-xs text-gray-600">Wellness • Tech • Community</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="text-gray-700 hover:text-purple-600 transition">About</a>
            <a href="#ecosystem" className="text-gray-700 hover:text-purple-600 transition">Ecosystem</a>
            <a href="#courses" className="text-gray-700 hover:text-purple-600 transition">Courses</a>
            <a href="#classes" className="text-gray-700 hover:text-purple-600 transition">Classes</a>
            <a href="#trainers" className="text-gray-700 hover:text-purple-600 transition">Trainers</a>
            <a href="#pricing" className="text-gray-700 hover:text-purple-600 transition">Pricing</a>
            <a href="#testimonials" className="text-gray-700 hover:text-purple-600 transition">Testimonials</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-full text-sm font-semibold bg-purple-100 border border-purple-200 text-gray-700 hover:bg-purple-200 transition">Login</button>
            <button className="px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg transition">Get Started</button>
            <button onClick={() => setMobileNavOpen(!mobileNavOpen)} className="md:hidden p-2 rounded-md bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" /></svg>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE NAV */}
      {mobileNavOpen && (
        <div className="fixed top-20 left-0 right-0 bg-white/95 z-40 border-b border-purple-200 md:hidden">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
            <a href="#home" className="py-2 text-gray-700">Home</a>
            <a href="#ecosystem" className="py-2 text-gray-700">Ecosystem</a>
            <a href="#courses" className="py-2 text-gray-700">Courses</a>
            <a href="#classes" className="py-2 text-gray-700">Classes</a>
            <a href="#trainers" className="py-2 text-gray-700">Trainers</a>
            <a href="#pricing" className="py-2 text-gray-700">Pricing</a>
          </div>
        </div>
      )}

      <main className="pt-24">
        {/* HERO (Dark Video, White Text) */}
        <section id="home" ref={heroRef} className="relative h-[88vh] flex items-center justify-center overflow-hidden">
          <video
            className="absolute inset-0 w-full h-full object-cover z-0"
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1526403224745-4c64f2f03f1a?auto=format&fit=crop&w=1600&q=80"
          >
            <source src="./gym.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 z-1 bg-slate-900/80"></div>

          <div className="relative z-20 max-w-6xl px-6 text-center hero-content text-white">
            <div className="inline-flex items-center gap-2 mb-4 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
              <span className="bg-gradient-to-r from-purple-400 to-green-400 text-slate-900 px-3 py-1 rounded-full text-sm font-semibold">
                New · 2025
              </span>
              <span className="text-sm opacity-90 text-gray-200">Integrated Gym & Wellness Platform</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg text-white">
              Wellnex — Wellness
              <br className="hidden md:block" /> Reimagined for the Next Generation
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
              A hybrid platform combining SoulWhispers (mental wellbeing) with GymKey (gym operations). Smart
              recommendations, bookings, telehealth — all privacy-first.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#ecosystem" className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:shadow-xl transition">
                Explore the Ecosystem
              </a>
              <button className="px-6 py-3 rounded-full bg-white/20 text-gray-100 font-semibold border border-purple-200/50 hover:bg-white/30 transition">
                Join Waitlist
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/20 backdrop-blur p-4 rounded-lg border border-purple-200">
                <div className="text-sm text-gray-300">Gyms Onboarded</div>
                <div className="text-3xl font-bold text-purple-300 mt-2">128+</div>
              </div>
              <div className="bg-white/20 backdrop-blur p-4 rounded-lg border border-purple-200">
                <div className="text-sm text-gray-300">Active Trainers</div>
                <div className="text-3xl font-bold text-purple-300 mt-2">256</div>
              </div>
              <div className="bg-white/20 backdrop-blur p-4 rounded-lg border border-purple-200">
                <div className="text-sm text-gray-300">App Downloads</div>
                <div className="text-3xl font-bold text-purple-300 mt-2">42k</div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT WELLNEX (New Section) */}
        <section id="about" ref={aboutRef} className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-slate-900">Where Wellness Meets What's Next</h2>
            <p className="text-lg text-gray-700 mt-4">
              At Wellnex Systems, we believe the future of health and fitness lies in intelligent, integrated, and deeply human-centered technology. Born from the fusion of "Wellness" and "Next," our platform is designed to elevate how people connect with their bodies, minds, and communities—anytime, anywhere.
            </p>
            <p className="text-lg font-semibold text-purple-600 mt-4">
              We're not just building apps. We're building a movement.
            </p>
          </div>
        </section>

        {/* ECOSYSTEM (Restored with Full Content) */}
        <section id="ecosystem" ref={ecosystemRef} className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900">Our Ecosystem</h2>
              <p className="text-gray-700 mt-3 max-w-2xl mx-auto">
                Two flagship products designed to work together: <strong>SoulWhispers</strong> for mental wellness and{" "}
                <strong>GymKey</strong> for gyms & studios.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl border border-purple-200 shadow-lg ecosystem-card">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-purple-500 to-green-400 flex items-center justify-center text-white font-semibold text-lg">S</div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-900">SoulWhispers</h3>
                    <p className="text-gray-700 mt-1">Mindfulness, AI mood tracking, journaling & telehealth — thoughtfully designed to support mental wellbeing.</p>
                    <ul className="mt-3 text-gray-700 list-disc list-inside space-y-1 text-sm">
                      <li>Guided meditations & courses</li>
                      <li>AI mood insights & personalization</li>
                      <li>Therapist booking & secure chat</li>
                    </ul>
                    <div className="mt-4 flex gap-3">
                      <button className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm">Get SoulWhispers</button>
                      <button className="px-4 py-2 rounded-full bg-purple-100 border border-purple-200 text-gray-700 text-sm">Learn more</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-purple-200 shadow-lg ecosystem-card">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-green-400 to-cyan-400 flex items-center justify-center text-white font-semibold text-lg">G</div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-900">GymKey</h3>
                    <p className="text-gray-700 mt-1">A complete gym management suite with check-ins, scheduling, payments and analytics — built for owners and chains.</p>
                    <ul className="mt-3 text-gray-700 list-disc list-inside space-y-1 text-sm">
                      <li>Member & class management</li>
                      <li>Access control & check-ins</li>
                      <li>Reports, revenue & retention tools</li>
                    </ul>
                    <div className="mt-4 flex gap-3">
                      <button className="px-4 py-2 rounded-full bg-purple-600 text-white font-semibold text-sm">Request Demo</button>
                      <button className="px-4 py-2 rounded-full bg-gray-200 border border-purple-200 text-gray-700 text-sm">For Gyms</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-purple-200 shadow-md ecosystem-feature">
                <h4 className="font-semibold text-slate-900">Privacy by Design</h4>
                <p className="text-gray-700 mt-2 text-sm">User-first controls, secure storage and HIPAA-aware flows.</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-purple-200 shadow-md ecosystem-feature">
                <h4 className="font-semibold text-slate-900">Wearable Integrations</h4>
                <p className="text-gray-700 mt-2 text-sm">Sync real-time heart rate, sleep and recovery metrics.</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-purple-200 shadow-md ecosystem-feature">
                <h4 className="font-semibold text-slate-900">Provider Tools</h4>
                <p className="text-gray-700 mt-2 text-sm">Clinician dashboards and seamless booking & payments.</p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY WELLNEX & WHATS COMING NEXT (New Section) */}
        <section id="why-wellnex" ref={whyWellnexRef} className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6 border-b pb-2 border-purple-100">Why Wellnex?</h2>
                <div className="space-y-6">
                  <div className="p-4 bg-gray-50 rounded-lg shadow-sm border border-purple-100 why-wellnex-item">
                    <h3 className="font-semibold text-xl text-purple-600">Integrated Wellness</h3>
                    <p className="text-gray-700 mt-1">Physical, mental, and emotional health in one ecosystem.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg shadow-sm border border-purple-100 why-wellnex-item">
                    <h3 className="font-semibold text-xl text-purple-600">AIDriven Personalization</h3>
                    <p className="text-gray-700 mt-1">Smart recommendations tailored to your goals.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg shadow-sm border border-purple-100 why-wellnex-item">
                    <h3 className="font-semibold text-xl text-purple-600">Scalable for Providers</h3>
                    <p className="text-gray-700 mt-1">From boutique studios to national gym chains.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg shadow-sm border border-purple-100 why-wellnex-item">
                    <h3 className="font-semibold text-xl text-purple-600">Built for the Future</h3>
                    <p className="text-gray-700 mt-1">Cloud-native, mobile-first, and privacy-conscious.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6 border-b pb-2 border-green-100">What's Coming Next</h2>
                <div className="bg-gray-50 p-6 rounded-xl shadow-md border border-green-200">
                  <p className="text-gray-700 mb-4">
                    We’re building a unified Wellnex Platform that brings together fitness, nutrition, mental health, and diagnostics into a single intelligent dashboard.
                  </p>
                  <h4 className="font-bold text-lg mt-5 mb-2 text-green-600">Coming Soon:</h4>
                  <ul className="text-gray-700 list-disc list-inside space-y-1 text-base">
                    <li>Wearable integration</li>
                    <li>Nutrition and meal planning</li>
                    <li>Corporate wellness dashboards</li>
                  </ul>
                  <a href="#" className="inline-block mt-6 px-6 py-2 rounded-full bg-green-500 text-white font-semibold text-sm hover:bg-green-600 transition">Get Early Access</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COURSES (New Section - Full Content) */}
        <section id="courses" ref={coursesRef} className="py-20 bg-gray-100">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-slate-900">Premium Digital Courses</h2>
                    <p className="text-gray-700 mt-2">Structured programs for long-term mastery from our expert trainers.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {courses.map((course, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl border border-purple-200 shadow-md course-card">
                            <img src={course.img} alt={course.title} className="w-full h-32 object-cover rounded-lg mb-3"/>
                            <h4 className="font-semibold text-slate-900">{course.title}</h4>
                            <p className="text-gray-600 text-sm mt-1 line-clamp-2">{course.description}</p>
                            <div className="mt-3 text-xs text-gray-500">Duration: <span className="font-medium text-purple-600">{course.duration}</span></div>
                            <div className="text-xs text-gray-500">Instructor: <span className="font-medium text-slate-900">{course.instructor}</span></div>
                            <button className="mt-4 w-full px-3 py-2 rounded-full bg-purple-600 text-white text-sm hover:bg-purple-700 transition">Enroll Now</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* CLASSES - 6 CARDS (Restored with Full Content) */}
        <section id="classes" ref={classesRef} className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Live Classes & Programs</h2>
                <p className="text-gray-700">Filter by type and join a class that fits your goals.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Yoga & Mindfulness", desc: "Daily guided flows for mobility and breathwork.", schedule: "Daily", img: "././digi_course_img_2.jpg", },
                { title: "Strength & Conditioning", desc: "Periodized programming for measurable gains.", schedule: "MWF", img: "./digi_course_img_1.webp", },
                { title: "Cardio & Endurance", desc: "HIIT & interval sessions to level up conditioning.", schedule: "Tues/Thurs", img: "./courses_3.jpg", },
                { title: "Pilates & Core", desc: "Build strength and flexibility with precision movements.", schedule: "Mon/Wed", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80", },
                { title: "Boxing & Combat", desc: "High-energy sessions combining technique and cardio.", schedule: "Sat/Sun", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80", },
                { title: "Spin & Cycling", desc: "Indoor cycling classes with motivating music and energy.", schedule: "Daily", img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1000&q=80", },
              ].map((cls, idx) => (
                <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-purple-200 hover:border-purple-300 transition class-card">
                  <img src={cls.img || "/placeholder.svg"} alt={cls.title} className="w-full h-44 object-cover rounded-lg mb-3" />
                  <h4 className="font-semibold text-slate-900">{cls.title}</h4>
                  <p className="text-gray-700 text-sm mt-1">{cls.desc}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-sm text-gray-700 font-semibold">{cls.schedule}</div>
                    <button className="px-3 py-1 rounded-full bg-purple-600 text-white text-sm hover:bg-purple-700 transition">Book</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* GYM TIMING & LOCATION (New Section - Full Content) */}
        <section id="timing" ref={gymTimingRef} className="py-20 bg-gray-100">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <h2 className="text-3xl font-bold text-slate-900">Gym Locations & Timing</h2>
                    <p className="text-gray-700 mt-3">Find a partner facility near you and check the operational hours.</p>
                    <a href="#" className="inline-block mt-4 px-4 py-2 rounded-full bg-purple-600 text-white text-sm hover:bg-purple-700 transition">View All Locations</a>
                </div>
                
                <div className="md:col-span-2 bg-white p-6 rounded-xl border border-purple-200 shadow-lg">
                    <h3 className="font-bold text-xl text-slate-900 mb-4">Wellnex Flagship Gym - Lahore</h3>
                    
                    <div className="grid grid-cols-2 gap-4 text-gray-700">
                        <div className="space-y-1">
                            <p className="font-medium text-slate-900">Timing:</p>
                            <p>Mon - Fri: 5:00 AM - 11:00 PM</p>
                            <p>Sat - Sun: 7:00 AM - 9:00 PM</p>
                        </div>
                        <div className="space-y-1">
                            <p className="font-medium text-slate-900">Address:</p>
                            <p>12-B, Wellness Ave, Gulberg III, Lahore</p>
                            <p className="text-sm text-purple-600 hover:underline cursor-pointer">Get Directions</p>
                        </div>
                    </div>
                    
                    <div className="mt-6">
                        <h4 className="font-medium text-slate-900">Peak Hours:</h4>
                        <div className="flex flex-wrap gap-2 mt-2">
                            <span className="px-3 py-1 text-sm rounded-full bg-red-100 text-red-600">7:00 AM - 9:00 AM (Busy)</span>
                            <span className="px-3 py-1 text-sm rounded-full bg-yellow-100 text-yellow-600">5:00 PM - 8:00 PM (Busy)</span>
                            <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-600">1:00 PM - 4:00 PM (Low)</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* TRAINERS - 6 WITH SLIDER (Restored with Full Content) */}
        <section id="trainers" ref={trainersRef} className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900">Our Trainers</h2>
              <p className="text-gray-700">Certified coaches available for personal and group sessions.</p>
            </div>

            <div className="relative">
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500"
                  style={{ transform: getTrainerTransform() }} // Use corrected function
                >
                  {trainers.map((trainer, idx) => (
                    <div key={idx} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4 trainer-slide">
                      <div className="bg-gray-50 backdrop-blur p-6 rounded-xl border border-purple-200 text-center">
                        <img src={trainer.image || "/placeholder.svg"} alt={trainer.name} className="w-28 h-28 rounded-full object-cover mx-auto mb-4" />
                        <h4 className="font-semibold text-lg text-slate-900">{trainer.name}</h4>
                        <div className="text-sm text-gray-700">{trainer.specialty}</div>
                        <p className="text-gray-700 mt-3 text-sm">{trainer.bio}</p>
                        <div className="mt-4 flex items-center justify-center gap-3">
                          <button className="px-3 py-1 rounded-full border border-purple-200 text-sm text-gray-700 hover:bg-purple-100 transition">Profile</button>
                          <button className="px-3 py-1 rounded-full bg-purple-600 text-white text-sm hover:bg-purple-700 transition">Book</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={prevTrainerSlide} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full bg-purple-100 border border-purple-200 text-purple-600 hover:bg-purple-200 transition flex items-center justify-center">❮</button>
              <button onClick={nextTrainerSlide} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full bg-purple-100 border border-purple-200 text-purple-600 hover:bg-purple-200 transition flex items-center justify-center">❯</button>

              <div className="flex justify-center gap-2 mt-6">
                {trainers.map((_, idx) => (
                  <button key={idx} onClick={() => setCurrentTrainerSlide(idx)} className={`h-2 rounded-full transition-all ${idx === currentTrainerSlide % trainers.length ? "bg-purple-500 w-8" : "bg-purple-500/30 w-2"}`}/>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STATS (Restored with Full Content) */}
        <section ref={statsRef} className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="flex gap-8">
              <div className="text-center stat-item">
                <div className="text-2xl font-bold text-slate-900">128+</div>
                <div className="text-sm text-gray-700">Partner Gyms</div>
              </div>
              <div className="text-center stat-item">
                <div className="text-2xl font-bold text-slate-900">42k</div>
                <div className="text-sm text-gray-700">Active Users</div>
              </div>
              <div className="text-center stat-item">
                <div className="text-2xl font-bold text-slate-900">256</div>
                <div className="text-sm text-gray-700">Trainers</div>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur p-4 rounded-xl border border-purple-200 waitlist-card">
              <div>
                <div className="text-sm text-gray-700">Want early access?</div>
                <div className="font-semibold text-slate-900">Join the Wellnex Preview Program</div>
              </div>
              <button className="mt-3 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm">
                Request Invite
              </button>
            </div>
          </div>
        </section>

        {/* PRICING (Restored with Full Content) */}
        <section id="pricing" ref={pricingRef} className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900">Membership & Pricing</h2>
              <p className="text-gray-700">Choose monthly or yearly plans. Upgrade anytime.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 backdrop-blur p-6 rounded-xl border border-purple-200 text-center pricing-card">
                <div className="text-sm font-semibold text-gray-700">Basic</div>
                <div className="text-3xl font-bold mt-4 text-slate-900">
                  $19<span className="text-sm font-normal">/mo</span>
                </div>
                <ul className="mt-4 text-sm text-gray-700 space-y-2">
                  <li>Gym Access</li>
                  <li>1 class / week</li>
                  <li>Community support</li>
                </ul>
                <button className="mt-6 px-6 py-2 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition">
                  Join Basic
                </button>
              </div>

              <div className="p-6 rounded-xl text-center bg-gradient-to-br from-purple-600 to-pink-600 transform scale-105 pricing-card">
                <div className="text-sm font-semibold opacity-90 text-white">Premium</div>
                <div className="text-3xl font-bold mt-4 text-white">
                  $39<span className="text-sm font-normal">/mo</span>
                </div>
                <ul className="mt-4 text-sm text-white space-y-2">
                  <li>All classes</li>
                  <li>Personal coach</li>
                  <li>Nutrition plan</li>
                </ul>
                <button className="mt-6 px-6 py-2 rounded-full bg-white text-purple-600 font-semibold hover:bg-gray-100 transition">
                  Choose Premium
                </button>
              </div>

              <div className="bg-gray-50 backdrop-blur p-6 rounded-xl border border-purple-200 text-center pricing-card">
                <div className="text-sm font-semibold text-gray-700">Elite</div>
                <div className="text-3xl font-bold mt-4 text-slate-900">
                  $59<span className="text-sm font-normal">/mo</span>
                </div>
                <ul className="mt-4 text-sm text-gray-700 space-y-2">
                  <li>VIP lounge</li>
                  <li>Premium gear</li>
                  <li>1:1 coaching</li>
                </ul>
                <button className="mt-6 px-6 py-2 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition">
                  Get Elite
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS - 6 WITH SLIDER (Restored with Full Content) */}
        <section id="testimonials" ref={testimonialsRef} className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-slate-900">What Members Say</h2>
            <p className="text-gray-700 mt-3 mb-8">Real experiences from our community.</p>

            <div className="relative max-w-4xl mx-auto">
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500"
                  style={{ transform: `translateX(-${currentTestimonialSlide * 100}%)` }}
                >
                  {testimonials.map((testimonial, idx) => (
                    <div key={idx} className="w-full flex-shrink-0 px-4 testimonial-slide">
                      <div className="bg-white p-8 rounded-xl border border-purple-200">
                        <div className="text-lg font-semibold text-slate-900">"{testimonial.quote}"</div>
                        <div className="mt-4 text-sm text-gray-700">
                          — {testimonial.author}, {testimonial.location}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={prevTestimonialSlide} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full bg-purple-100 border border-purple-200 text-purple-600 hover:bg-purple-200 transition flex items-center justify-center">❮</button>
              <button onClick={nextTestimonialSlide} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full bg-purple-100 border border-purple-200 text-purple-600 hover:bg-purple-200 transition flex items-center justify-center">❯</button>

              <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, idx) => (
                  <button key={idx} onClick={() => setCurrentTestimonialSlide(idx)} className={`h-2 rounded-full transition-all ${idx === currentTestimonialSlide ? "bg-purple-500 w-8" : "bg-purple-500/30 w-2"}`}/>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT (Restored with Full Content) */}
        <section id="contact" ref={contactRef} className="py-20 bg-gradient-to-br from-gray-100 to-white">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl border border-purple-200 shadow-lg">
              <h3 className="font-bold text-xl text-slate-900">Get in Touch</h3>
              <p className="text-gray-700 mt-2">Questions, partnerships or demo requests — send a message.</p>

              <form className="mt-4 space-y-3 contact-form">
                <input required className="w-full px-4 py-2 border border-purple-200 rounded bg-gray-50 text-slate-900 placeholder-gray-500 focus:outline-none focus:border-purple-300" placeholder="Full name"/>
                <input type="email" required className="w-full px-4 py-2 border border-purple-200 rounded bg-gray-50 text-slate-900 placeholder-gray-500 focus:outline-none focus:border-purple-300" placeholder="Email address"/>
                <textarea rows={4} className="w-full px-4 py-2 border border-purple-200 rounded bg-gray-50 text-slate-900 placeholder-gray-500 focus:outline-none focus:border-purple-300" placeholder="How can we help?"/>
                <div className="flex items-center gap-3">
                  <button className="px-5 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:shadow-lg transition">Send Message</button>
                  <button type="button" className="px-5 py-2 rounded-full bg-purple-100 border border-purple-200 text-gray-700 hover:bg-purple-200 transition">Request Demo</button>
                </div>
              </form>
            </div>

            <div className="p-6">
              <h4 className="font-semibold text-lg text-slate-900">Contact</h4>
              <p className="text-gray-700 mt-2">hello@wellnex.example • +92 300 0000000</p>
              <div className="mt-4 grid grid-cols-2 gap-3 contact-images">
                {/* FIX: Added descriptive alt text */}
                <img src="https://images.unsplash.com/photo-1505751172876-fa192304f248?auto=format&fit=crop&w=800&q=60" className="w-full h-44 object-cover rounded-lg" alt="People working out in a modern gym"/>
                <img src="https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=800&q=60" className="w-full h-44 object-cover rounded-lg" alt="Close-up of gym equipment and weights"/>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER (Big, Beautiful, with Tabs - Full Content) */}
      <footer className="bg-slate-900 text-white py-16 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8">

          {/* Column 1: Logo & Mission */}
          <div className="col-span-2 md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-400 to-green-400 flex items-center justify-center text-slate-900 font-bold text-lg">W</div>
              <div className="font-bold text-xl">Wellnex Systems</div>
            </div>
            <p className="text-sm text-gray-400">Empowering Wellness Through Technology.</p>
            <p className="text-sm text-gray-400 pt-2">© 2025 Wellnex Systems. All rights reserved.</p>
          </div>

          {/* Column 2: Platform Links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-lg text-purple-400">Platform</h4>
            <nav className="flex flex-col space-y-2 text-sm">
              <a href="#about" className="text-gray-300 hover:text-purple-300 transition">About Wellnex</a>
              <a href="#courses" className="text-gray-300 hover:text-purple-300 transition">Digital Courses</a>
              <a href="#classes" className="text-gray-300 hover:text-purple-300 transition">Live Classes</a>
              <a href="#trainers" className="text-gray-300 hover:text-purple-300 transition">Expert Trainers</a>
            </nav>
          </div>

          {/* Column 3: Apps & Future */}
          <div className="space-y-3">
            <h4 className="font-semibold text-lg text-green-400">Apps & Future</h4>
            <nav className="flex flex-col space-y-2 text-sm">
              <a href="#ecosystem" className="text-gray-300 hover:text-green-300 transition">SoulWhispers</a>
              <a href="#ecosystem" className="text-gray-300 hover:text-green-300 transition">GymKey</a>
              <a href="#why-wellnex" className="text-gray-300 hover:text-green-300 transition">What's Coming Next</a>
              <a href="#waitlist" className="text-gray-300 hover:text-green-300 transition">Join Waitlist</a>
            </nav>
          </div>

          {/* Column 4: Contact & Legal */}
          <div className="space-y-3">
            <h4 className="font-semibold text-lg text-pink-400">Contact</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-300" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/></svg>
                <a href="mailto:info@wellnexsystems.com" className="hover:text-pink-300">info@wellnexsystems.com</a>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-300" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 9.4A10.864 10.864 0 0110 4c4.478 0 8.243 2.915 9.4 7H4.332zM14 10a4 4 0 10-8 0 4 4 0 008 0z" clipRule="evenodd"/></svg>
                <a href="https://www.wellnexsystems.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300">www.wellnexsystems.com</a>
              </div>
              <a href="#" className="text-gray-400 pt-3 hover:text-white transition block">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition block">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}