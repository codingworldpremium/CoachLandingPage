import React, { useState, useEffect } from 'react';
import { Star, Users, Award, TrendingUp, BookOpen, Brain, Heart, Sparkles, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter, ArrowRight, CheckCircle, Menu, X } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id^="section-"]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Mother of 7-year-old",
      text: "My son was struggling with focus and confidence. Within 3 months, his grades improved dramatically and he became more self-assured. This program truly transformed our family's life!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
    },
    {
      name: "David Chen",
      role: "Father of twin girls",
      text: "The personalized approach and practical strategies helped our daughters develop emotional intelligence beyond our expectations. We're so grateful for this guidance!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
    },
    {
      name: "Priya Sharma",
      role: "Mother of 5-year-old",
      text: "As a working parent, I struggled to balance everything. These coaching sessions gave me tools to nurture my child's development effectively. Absolutely life-changing!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    }
  ];

  const programs = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Cognitive Development",
      description: "Enhance problem-solving skills, memory, and critical thinking through age-appropriate activities and personalized strategies.",
      features: ["Memory enhancement", "Logic building", "Creative thinking"]
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Emotional Intelligence",
      description: "Build emotional awareness, empathy, and self-regulation skills for better relationships and mental wellbeing.",
      features: ["Self-awareness", "Empathy training", "Stress management"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Social Skills",
      description: "Develop confidence, communication abilities, and healthy peer relationships in a supportive environment.",
      features: ["Communication skills", "Teamwork", "Leadership"]
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Academic Excellence",
      description: "Personalized learning strategies to improve focus, study habits, and overall academic performance.",
      features: ["Study techniques", "Focus training", "Goal setting"]
    }
  ];

  const stats = [
    { number: "15+", label: "Years Experience", icon: <Award className="w-6 h-6" /> },
    { number: "2000+", label: "Children Coached", icon: <Users className="w-6 h-6" /> },
    { number: "98%", label: "Success Rate", icon: <TrendingUp className="w-6 h-6" /> },
    { number: "500+", label: "Happy Families", icon: <Heart className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <style>
        {`
          html {
            scroll-behavior: smooth;
          }
          section {
            scroll-margin-top: 64px;
          }
        `}
      </style>
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md fixed w-full z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-indigo-600" />
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                BrightMinds Coach
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="text-gray-700 hover:text-indigo-600 transition">Home</a>
              <a href="#section-about" onClick={(e) => handleNavClick(e, 'section-about')} className="text-gray-700 hover:text-indigo-600 transition">About</a>
              <a href="#section-programs" onClick={(e) => handleNavClick(e, 'section-programs')} className="text-gray-700 hover:text-indigo-600 transition">Programs</a>
              <a href="#section-testimonials" onClick={(e) => handleNavClick(e, 'section-testimonials')} className="text-gray-700 hover:text-indigo-600 transition">Testimonials</a>
              <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="text-gray-700 hover:text-indigo-600 transition">Contact</a>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-3 space-y-3">
              <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="block text-gray-700 hover:text-indigo-600">Home</a>
              <a href="#section-about" onClick={(e) => handleNavClick(e, 'section-about')} className="block text-gray-700 hover:text-indigo-600">About</a>
              <a href="#section-programs" onClick={(e) => handleNavClick(e, 'section-programs')} className="block text-gray-700 hover:text-indigo-600">Programs</a>
              <a href="#section-testimonials" onClick={(e) => handleNavClick(e, 'section-testimonials')} className="block text-gray-700 hover:text-indigo-600">Testimonials</a>
              <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="block text-gray-700 hover:text-indigo-600">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium">
                  ✨ Transform Your Child's Future
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Unlock Your Child's{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Hidden Potential
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Expert coaching to nurture cognitive, emotional, and social development. 
                Give your child the gift of confidence, creativity, and lifelong success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.link/p0s31a" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition flex items-center justify-center"
                >
                  Start Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                {/* <button className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-indigo-50 transition">
                  View Programs
                </button> */}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-3xl transform rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=700&fit=crop"
                alt="Child Development"
                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="flex justify-center mb-3 text-indigo-600">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Expert Section */}
      <section id="section-about" className={`py-20 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible['section-about'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-indigo-400 rounded-3xl transform -rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=600&fit=crop"
                alt="Expert Coach"
                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                Meet Your Expert Coach
              </h2>
              <p className="text-lg text-gray-600">
                Hi, I'm Dr. Emma Richardson, a certified child development specialist with over 15 years 
                of experience helping children reach their full potential.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Ph.D. in Child Psychology</h3>
                    <p className="text-gray-600">Stanford University, specialized in cognitive development</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Certified Parent Coach</h3>
                    <p className="text-gray-600">International Coach Federation accredited professional</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Author & Speaker</h3>
                    <p className="text-gray-600">Published researcher and keynote speaker on child development</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="section-programs" className={`py-20 px-4 sm:px-6 lg:px-8 bg-white/50 transition-all duration-1000 ${isVisible['section-programs'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Development Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored coaching programs designed to nurture every aspect of your child's growth
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((program, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white mb-6">
                  {program.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-6">{program.description}</p>
                <div className="space-y-2">
                  {program.features.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="section-testimonials" className={`py-20 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible['section-testimonials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Parents Are Saying
            </h2>
            <p className="text-xl text-gray-600">
              Real transformations from families who trusted us with their children's development
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Feedback Gallery */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Parent Feedback Moments
            </h2>
            <p className="text-xl text-gray-600">
              Celebrating milestones and achievements together
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=300&h=300&fit=crop"
            ].map((img, idx) => (
              <div key={idx} className="relative overflow-hidden rounded-2xl shadow-lg group">
                <img
                  src={img}
                  alt={`Feedback ${idx + 1}`}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Child's Transformation?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book a free consultation today and discover how we can unlock your child's full potential
          </p>
          <a 
            href="https://wa.link/p0s31a" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white text-indigo-600 px-10 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition"
          >
            Schedule Free Consultation
          </a>
          <p className="mt-6 text-sm opacity-75">
            No credit card required • 30-minute session • Personalized recommendations
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="w-8 h-8 text-indigo-400" />
                <span className="text-xl font-bold">BrightMinds Coach</span>
              </div>
              <p className="text-gray-400 mb-6">
                Empowering children to reach their full potential through expert guidance and personalized coaching.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#section-about" onClick={(e) => handleNavClick(e, 'section-about')} className="hover:text-white transition">About Us</a></li>
                <li><a href="#section-programs" onClick={(e) => handleNavClick(e, 'section-programs')} className="hover:text-white transition">Programs</a></li>
                <li><a href="#section-testimonials" onClick={(e) => handleNavClick(e, 'section-testimonials')} className="hover:text-white transition">Testimonials</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Resources</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-indigo-400" />
                  <span>hello@brightminds.com</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-indigo-400" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                  <span>123 Learning Lane, Education City, EC 12345</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 BrightMinds Coach. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}