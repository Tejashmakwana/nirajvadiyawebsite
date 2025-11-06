import { useEffect, useState } from "react";
import "@/App.css";
import axios from "axios";
import { Mail, MapPin, Phone, Github, Linkedin, Twitter, Instagram, Send, Menu, X } from "lucide-react";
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
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPortfolioData();
  }, []);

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
      toast.success("Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="animate-pulse text-2xl font-light text-slate-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-serif font-bold text-slate-900">NK</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-slate-700 hover:text-slate-900 transition-colors text-sm font-medium" data-testid="nav-about">
                About
              </button>
              <button onClick={() => scrollToSection('projects')} className="text-slate-700 hover:text-slate-900 transition-colors text-sm font-medium" data-testid="nav-projects">
                Projects
              </button>
              <button onClick={() => scrollToSection('experience')} className="text-slate-700 hover:text-slate-900 transition-colors text-sm font-medium" data-testid="nav-experience">
                Experience
              </button>
              <button onClick={() => scrollToSection('skills')} className="text-slate-700 hover:text-slate-900 transition-colors text-sm font-medium" data-testid="nav-skills">
                Skills
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-slate-700 hover:text-slate-900 transition-colors text-sm font-medium" data-testid="nav-contact">
                Contact
              </button>
              <div className="flex items-center space-x-3">
                <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-900 transition-colors" data-testid="nav-linkedin">
                  <Linkedin size={18} />
                </a>
                <a href={portfolioData.social.twitter} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-900 transition-colors" data-testid="nav-twitter">
                  <Twitter size={18} />
                </a>
                <a href={portfolioData.social.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-900 transition-colors" data-testid="nav-instagram">
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-slate-700"
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200" data-testid="mobile-menu">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-slate-700 hover:text-slate-900 transition-colors py-2" data-testid="mobile-nav-about">
                About
              </button>
              <button onClick={() => scrollToSection('projects')} className="block w-full text-left text-slate-700 hover:text-slate-900 transition-colors py-2" data-testid="mobile-nav-projects">
                Projects
              </button>
              <button onClick={() => scrollToSection('experience')} className="block w-full text-left text-slate-700 hover:text-slate-900 transition-colors py-2" data-testid="mobile-nav-experience">
                Experience
              </button>
              <button onClick={() => scrollToSection('skills')} className="block w-full text-left text-slate-700 hover:text-slate-900 transition-colors py-2" data-testid="mobile-nav-skills">
                Skills
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-slate-700 hover:text-slate-900 transition-colors py-2" data-testid="mobile-nav-contact">
                Contact
              </button>
              <div className="flex items-center space-x-4 pt-2">
                <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-600" data-testid="mobile-nav-linkedin">
                  <Linkedin size={20} />
                </a>
                <a href={portfolioData.social.twitter} target="_blank" rel="noopener noreferrer" className="text-slate-600" data-testid="mobile-nav-twitter">
                  <Twitter size={20} />
                </a>
                <a href={portfolioData.social.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-600" data-testid="mobile-nav-instagram">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero-section relative min-h-screen flex items-center pt-16" data-testid="hero-section">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-100/40 to-purple-100/40 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-tr from-pink-100/40 to-orange-100/40 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-slate-900 leading-tight" data-testid="hero-name">
                  {portfolioData.name}
                </h1>
                <p className="text-xl sm:text-2xl text-slate-600 font-light" data-testid="hero-title">
                  {portfolioData.title}
                </p>
                <p className="flex items-center text-slate-500 text-lg" data-testid="hero-location">
                  <MapPin size={20} className="mr-2" />
                  {portfolioData.location}
                </p>
              </div>
              
              <p className="text-lg text-slate-700 italic" data-testid="hero-tagline">
                {portfolioData.tagline}
              </p>

              <div className="flex flex-wrap gap-3">
                {portfolioData.interests.slice(0, 6).map((interest, idx) => (
                  <span key={idx} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium" data-testid={`interest-${idx}`}>
                    #{interest}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button onClick={() => scrollToSection('contact')} size="lg" className="bg-slate-900 hover:bg-slate-800" data-testid="cta-contact">
                  <Send className="mr-2" size={18} />
                  Get In Touch
                </Button>
                <Button onClick={() => scrollToSection('experience')} variant="outline" size="lg" data-testid="cta-view-work">
                  View My Work
                </Button>
              </div>
            </div>

            <div className="relative lg:pl-12">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full blur-2xl opacity-30"></div>
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwwfHx8fDE3NjI0MjUzODZ8MA&ixlib=rb-4.1.0&q=85"
                  alt="Niraj K. Viradiya"
                  className="relative rounded-full w-80 h-80 object-cover border-8 border-white shadow-2xl mx-auto"
                  data-testid="hero-image"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200" data-testid="stat-experience">
                  <div className="text-3xl font-bold text-slate-900">{portfolioData.stats.experience}</div>
                  <div className="text-sm text-slate-600 mt-1">Years Experience</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200" data-testid="stat-projects">
                  <div className="text-3xl font-bold text-slate-900">{portfolioData.stats.projects}</div>
                  <div className="text-sm text-slate-600 mt-1">Projects Done</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200" data-testid="stat-community">
                  <div className="text-3xl font-bold text-slate-900">{portfolioData.stats.community}</div>
                  <div className="text-sm text-slate-600 mt-1">Community Size</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200" data-testid="stat-satisfaction">
                  <div className="text-3xl font-bold text-slate-900">{portfolioData.stats.satisfaction}</div>
                  <div className="text-sm text-slate-600 mt-1">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 mb-6" data-testid="about-heading">
                Biography
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed" data-testid="about-bio">
                {portfolioData.bio}
              </p>
              
              <div className="mt-12 space-y-6">
                <h3 className="text-2xl font-serif font-bold text-slate-900" data-testid="services-heading">Services</h3>
                <div className="grid grid-cols-2 gap-4">
                  {portfolioData.services.map((service, idx) => (
                    <div key={idx} className="flex items-center space-x-2" data-testid={`service-${idx}`}>
                      <div className="w-2 h-2 bg-slate-900 rounded-full"></div>
                      <span className="text-slate-700">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6" data-testid="contact-info-heading">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3" data-testid="contact-location">
                    <MapPin size={20} className="text-slate-600 mt-1" />
                    <div>
                      <div className="font-medium text-slate-900">Location</div>
                      <div className="text-slate-600">{portfolioData.location}</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3" data-testid="contact-email">
                    <Mail size={20} className="text-slate-600 mt-1" />
                    <div>
                      <div className="font-medium text-slate-900">Email</div>
                      <a href={`mailto:${portfolioData.email}`} className="text-slate-600 hover:text-slate-900">
                        {portfolioData.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6" data-testid="social-heading">Connect With Me</h3>
                <div className="flex space-x-4">
                  <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-100 hover:bg-slate-900 hover:text-white rounded-full flex items-center justify-center transition-all" data-testid="social-linkedin">
                    <Linkedin size={20} />
                  </a>
                  <a href={portfolioData.social.twitter} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-100 hover:bg-slate-900 hover:text-white rounded-full flex items-center justify-center transition-all" data-testid="social-twitter">
                    <Twitter size={20} />
                  </a>
                  <a href={portfolioData.social.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-100 hover:bg-slate-900 hover:text-white rounded-full flex items-center justify-center transition-all" data-testid="social-instagram">
                    <Instagram size={20} />
                  </a>
                  <a href={portfolioData.social.github} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-100 hover:bg-slate-900 hover:text-white rounded-full flex items-center justify-center transition-all" data-testid="social-github">
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-white" data-testid="skills-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 mb-12 text-center" data-testid="skills-heading">
            My Advantages
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {portfolioData.skills.map((skill, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-shadow" data-testid={`skill-card-${idx}`}>
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-900" data-testid={`skill-name-${idx}`}>{skill.name}</h3>
                  <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                      <div>
                        <span className="text-3xl font-bold text-slate-900" data-testid={`skill-level-${idx}`}>{skill.level}%</span>
                      </div>
                    </div>
                    <div className="overflow-hidden h-2 text-xs flex rounded-full bg-slate-200">
                      <div
                        style={{ width: `${skill.level}%` }}
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-slate-900 transition-all duration-500"
                        data-testid={`skill-bar-${idx}`}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white" data-testid="projects-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 mb-4" data-testid="projects-heading">
              My Latest Works
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto" data-testid="projects-subheading">
              A showcase of impactful projects that blend creativity, strategy, and authentic storytelling
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioData.projects.map((project, idx) => (
              <div key={project.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200 hover:shadow-2xl transition-all duration-300" data-testid={`project-card-${idx}`}>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    data-testid={`project-image-${idx}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2" data-testid={`project-category-${idx}`}>
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-slate-700 transition-colors" data-testid={`project-title-${idx}`}>
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2" data-testid={`project-description-${idx}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIdx) => (
                      <span key={tagIdx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs" data-testid={`project-tag-${idx}-${tagIdx}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education Section */}
      <section id="experience" className="py-24 bg-slate-50" data-testid="experience-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 mb-16 text-center" data-testid="experience-heading">
            Education & Experience
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Education Column */}
            <div className="space-y-8">
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-8" data-testid="education-subheading">Education</h3>
              {portfolioData.education.map((edu, idx) => (
                <div key={idx} className="relative pl-8 border-l-2 border-slate-200 pb-8" data-testid={`education-item-${idx}`}>
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-slate-900 rounded-full"></div>
                  <div className="text-sm text-slate-500 mb-2" data-testid={`education-year-${idx}`}>{edu.year}</div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1" data-testid={`education-degree-${idx}`}>{edu.degree}</h4>
                  <p className="text-slate-600" data-testid={`education-institution-${idx}`}>{edu.institution}</p>
                  <p className="text-sm text-slate-500" data-testid={`education-location-${idx}`}>{edu.location}</p>
                </div>
              ))}
            </div>

            {/* Experience Columns */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-8" data-testid="work-experience-subheading">Work Experience</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {portfolioData.experience.map((exp, idx) => (
                  <div key={idx} className="relative pl-8 border-l-2 border-slate-200" data-testid={`experience-item-${idx}`}>
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-slate-900 rounded-full"></div>
                    <div className="text-sm text-slate-500 mb-2" data-testid={`experience-year-${idx}`}>{exp.year}</div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1" data-testid={`experience-title-${idx}`}>{exp.title}</h4>
                    <p className="text-slate-600" data-testid={`experience-company-${idx}`}>{exp.company}</p>
                    <p className="text-sm text-slate-500" data-testid={`experience-location-${idx}`}>{exp.location}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-slate-50 to-slate-100" data-testid="contact-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 mb-4" data-testid="contact-heading">
              Let's Work Together
            </h2>
            <p className="text-lg text-slate-600" data-testid="contact-subheading">
              Have a project in mind? Feel free to reach out!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 sm:p-12 rounded-2xl shadow-xl border border-slate-200" data-testid="contact-form">
            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Your Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full"
                    data-testid="contact-form-name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="w-full"
                    data-testid="contact-form-email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Project Inquiry"
                  className="w-full"
                  data-testid="contact-form-subject"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project..."
                  rows={6}
                  className="w-full"
                  data-testid="contact-form-message"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-slate-900 hover:bg-slate-800"
                disabled={isSubmitting}
                data-testid="contact-form-submit"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send className="ml-2" size={18} />
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-lg font-serif font-bold" data-testid="footer-name">Niraj K. Viradiya</p>
              <p className="text-slate-400 text-sm mt-1" data-testid="footer-tagline">Building meaningful connections through content</p>
            </div>
            
            <div className="flex space-x-6">
              <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors" data-testid="footer-linkedin">
                <Linkedin size={20} />
              </a>
              <a href={portfolioData.social.twitter} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors" data-testid="footer-twitter">
                <Twitter size={20} />
              </a>
              <a href={portfolioData.social.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors" data-testid="footer-instagram">
                <Instagram size={20} />
              </a>
              <a href={portfolioData.social.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors" data-testid="footer-github">
                <Github size={20} />
              </a>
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