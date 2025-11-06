import { useEffect, useState } from "react";
import "@/App.css";
import axios from "axios";
import { Mail, Menu, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPortfolioData();
  }, []);

  useEffect(() => {
    if (portfolioData && portfolioData.carouselImages) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % portfolioData.carouselImages.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [portfolioData]);

  const fetchPortfolioData = async () => {
    try {
      const response = await axios.get(`${API}/portfolio`);
      setPortfolioData(response.data);
      setLoading(false);
    } catch (e) {
      console.error("Error fetching portfolio data:", e);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post(`${API}/contact`, formData);
      toast.success("Message sent successfully!");
      setFormData({ email: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextSlide = () => {
    if (portfolioData && portfolioData.carouselImages) {
      setCurrentSlide((prev) => (prev + 1) % portfolioData.carouselImages.length);
    }
  };

  const prevSlide = () => {
    if (portfolioData && portfolioData.carouselImages) {
      setCurrentSlide((prev) => (prev - 1 + portfolioData.carouselImages.length) % portfolioData.carouselImages.length);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  if (loading || !portfolioData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f3f0]">
        <div className="animate-pulse text-2xl font-light text-slate-800">Loading...</div>
      </div>
    );
  }

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f5f3f0]/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <span className="text-2xl font-bold" style={{fontFamily: '"Space Grotesk", sans-serif'}} data-testid="logo">
                <span className="text-slate-900">NIRAJ</span>
                <span className="text-slate-600 font-light italic ml-1">K. Viradiya</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-slate-700 hover:text-slate-900 transition-colors text-sm uppercase tracking-wider font-medium" data-testid="nav-about">
                About
              </button>
              <button onClick={() => scrollToSection('interests')} className="text-slate-700 hover:text-slate-900 transition-colors text-sm uppercase tracking-wider font-medium" data-testid="nav-interests">
                Interests
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-slate-700 hover:text-slate-900 transition-colors text-sm uppercase tracking-wider font-medium" data-testid="nav-contact">
                Contact
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-slate-700 w-10 h-10 flex items-center justify-center"
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#f5f3f0] border-t border-slate-200" data-testid="mobile-menu">
            <div className="px-6 py-6 space-y-4">
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-slate-700 hover:text-slate-900 transition-colors py-2 uppercase tracking-wider" data-testid="mobile-nav-about">
                About
              </button>
              <button onClick={() => scrollToSection('interests')} className="block w-full text-left text-slate-700 hover:text-slate-900 transition-colors py-2 uppercase tracking-wider" data-testid="mobile-nav-interests">
                Interests
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-slate-700 hover:text-slate-900 transition-colors py-2 uppercase tracking-wider" data-testid="mobile-nav-contact">
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero-section relative min-h-screen flex items-center pt-20 bg-[#f5f3f0]" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <p className="text-lg text-slate-600 font-light italic" style={{fontFamily: '"Crimson Text", serif'}} data-testid="hero-greeting">
                  Hey, I'm Niraj
                </p>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-tight" data-testid="hero-tagline">
                  <span className="block font-bold text-slate-900" style={{fontFamily: '"Space Grotesk", sans-serif'}}>BUILDING</span>
                  <span className="block font-light italic text-slate-800" style={{fontFamily: '"Crimson Text", serif', fontSize: '0.85em'}}>Meaningful</span>
                  <span className="block font-bold text-slate-900" style={{fontFamily: '"Space Grotesk", sans-serif'}}>& IMPACTFUL</span>
                  <span className="block font-bold text-slate-900" style={{fontFamily: '"Space Grotesk", sans-serif'}}>CONNECTIONS</span>
                </h1>
              </div>

              <div className="pt-4">
                <Button 
                  onClick={() => scrollToSection('contact')} 
                  className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-6 text-base rounded-full group"
                  data-testid="cta-button"
                >
                  Get in touch
                  <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">→</span>
                </Button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="relative">
                <img
                  src={portfolioData.profileImage}
                  alt="Niraj K. Viradiya"
                  className="w-full h-auto object-cover shadow-2xl"
                  style={{filter: 'grayscale(20%) contrast(1.1)'}}
                  data-testid="hero-image"
                />
              </div>
              
              {/* Vertical Text */}
              <div className="hidden lg:block absolute -right-12 top-1/2 -translate-y-1/2">
                <p className="text-sm uppercase tracking-widest text-slate-500" style={{writingMode: 'vertical-rl', letterSpacing: '0.3em'}} data-testid="vertical-label">
                  MEDIA CREATOR
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-white" data-testid="about-section">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-8" style={{fontFamily: '"Crimson Text", serif'}} data-testid="about-heading">
                {portfolioData.tagline}
              </h2>
            </div>
            <div>
              <p className="text-lg text-slate-600 leading-relaxed" style={{fontFamily: '"Inter", sans-serif'}} data-testid="about-bio">
                {portfolioData.bio}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interests Carousel Section */}
      <section id="interests" className="py-32 bg-[#f5f3f0]" data-testid="interests-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-16 text-center" style={{fontFamily: '"Crimson Text", serif'}} data-testid="interests-heading">
            My Interests
          </h2>
          
          <div className="relative">
            {/* Carousel */}
            <div className="relative h-[500px] overflow-hidden rounded-lg shadow-2xl" data-testid="carousel">
              {portfolioData.carouselImages.map((item, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    idx === currentSlide ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
                  }`}
                  data-testid={`carousel-slide-${idx}`}
                >
                  <img
                    src={item.image}
                    alt={item.tag}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent">
                    <div className="absolute bottom-12 left-12">
                      <h3 className="text-4xl font-bold text-white" style={{fontFamily: '"Space Grotesk", sans-serif'}} data-testid={`carousel-tag-${idx}`}>
                        #{item.tag}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/40 rounded-full flex items-center justify-center transition-all"
              data-testid="carousel-prev"
            >
              <ChevronLeft className="text-white" size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/40 rounded-full flex items-center justify-center transition-all"
              data-testid="carousel-next"
            >
              <ChevronRight className="text-white" size={24} />
            </button>

            {/* Slide Counter */}
            <div className="absolute bottom-4 right-4 text-white bg-slate-900/50 backdrop-blur-sm px-4 py-2 rounded-full" data-testid="slide-counter">
              <span className="font-bold">{currentSlide + 1}</span>
              <span className="mx-2">/</span>
              <span>{portfolioData.carouselImages.length}</span>
            </div>
          </div>

          {/* Interest Tags */}
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {portfolioData.interests.map((interest, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  idx === currentSlide
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
                data-testid={`interest-tag-${idx}`}
              >
                #{interest}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-white" data-testid="contact-section">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4" style={{fontFamily: '"Crimson Text", serif'}} data-testid="contact-heading">
              Let's Connect
            </h2>
            <p className="text-lg text-slate-600" data-testid="contact-subheading">
              Send me a message and let's create something amazing together
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2 uppercase tracking-wider">
                Your Email *
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="you@example.com"
                className="w-full h-12 bg-[#f5f3f0] border-slate-300"
                data-testid="contact-form-email"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2 uppercase tracking-wider">
                Message *
              </label>
              <Textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell me about your project or just say hello..."
                rows={6}
                className="w-full bg-[#f5f3f0] border-slate-300"
                data-testid="contact-form-message"
              />
            </div>

            <div className="text-center pt-4">
              <Button
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 text-white px-12 py-6 text-base rounded-full group"
                disabled={isSubmitting}
                data-testid="contact-form-submit"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">→</span>
              </Button>
            </div>
          </form>

          <div className="text-center mt-12">
            <p className="text-slate-600 mb-4">Or email me directly at:</p>
            <a 
              href={`mailto:${portfolioData.email}`} 
              className="inline-flex items-center text-slate-900 hover:text-slate-700 font-medium transition-colors"
              data-testid="email-link"
            >
              <Mail size={20} className="mr-2" />
              {portfolioData.email}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12" data-testid="footer">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-lg font-bold" style={{fontFamily: '"Space Grotesk", sans-serif'}} data-testid="footer-name">Niraj K. Viradiya</p>
              <p className="text-slate-400 text-sm mt-1" data-testid="footer-tagline">Media Creator & Community Builder</p>
            </div>
            
            <div className="text-slate-400 text-sm" data-testid="footer-copyright">
              © {new Date().getFullYear()} All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;