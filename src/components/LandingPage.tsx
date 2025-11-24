import { useNavigate } from 'react-router-dom';
import { 
  Upload, 
  Calendar, 
  Wallet, 
  Leaf, 
  Recycle, 
  Users, 
  TrendingUp,
  ChevronRight,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Star
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import Navbar from './Navbar';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function LandingPage() {
  const navigate = useNavigate();

  const materials = [
    {
      name: 'Plastic Bottles',
      price: '₹25/kg',
      image: 'https://images.unsplash.com/photo-1557344252-4d5c9909579c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      icon: '♻️'
    },
    {
      name: 'Paper/Cardboard',
      price: '₹15/kg',
      image: 'https://images.unsplash.com/photo-1719600804011-3bff3909b183?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      icon: '📄'
    },
    {
      name: 'Metals',
      price: '₹40/kg',
      image: 'https://images.unsplash.com/photo-1625662276901-4a7ec44fbeed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      icon: '🔧'
    },
    {
      name: 'Electronics',
      price: '₹35/kg',
      image: 'https://images.unsplash.com/photo-1612965110667-4175024b0dcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      icon: '💻'
    },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Homemaker',
      content: 'RecycleHub made it so easy to recycle and earn money! The pickup service is prompt and the payment is instant.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1610208033812-c0d714ad9b5a?w=100&h=100&fit=crop'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Business Owner',
      content: 'As a small business, we generate a lot of cardboard waste. RecycleHub helps us dispose of it responsibly while earning some money back.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    },
    {
      name: 'Amit Patel',
      role: 'Apartment Resident',
      content: 'The app is user-friendly and the drivers are professional. Highly recommend RecycleHub for anyone wanting to recycle!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
  ];

  const faqs = [
    {
      question: 'What materials do you accept?',
      answer: 'We accept plastic bottles, paper, cardboard, metals, glass, and electronics. Check our Materials section for the complete list and pricing.'
    },
    {
      question: 'How does the pickup process work?',
      answer: 'Simply submit your materials through our app with photos, select a convenient pickup time, and our driver will collect the materials from your doorstep.'
    },
    {
      question: 'When will I receive my payment?',
      answer: 'Payment is processed within 24 hours of successful pickup verification. Money is transferred directly to your registered bank account or wallet.'
    },
    {
      question: 'Is there a minimum quantity requirement?',
      answer: 'Yes, the minimum pickup quantity is 5kg for mixed materials or 3kg for single material types.'
    },
    {
      question: 'What areas do you serve?',
      answer: 'We currently operate in major cities across India. Enter your pincode during registration to check if we service your area.'
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar transparent />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2D6A4F] to-[#1e4d38] text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <Leaf className="w-4 h-4" />
                <span className="text-sm">Eco-Friendly • Sustainable • Profitable</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
                Turn Your Waste Into Cash
              </h1>
              <p className="text-xl mb-8 text-white/90">
                Join India's largest recycling marketplace. Sell your recyclables, contribute to a cleaner planet, and earn money—all with just a few clicks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-white text-[#2D6A4F] hover:bg-white/90"
                  onClick={() => navigate('/register')}
                >
                  Get Started
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10"
                  onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1750451187464-90febd11576f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                alt="Recycling"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-[#212529] mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple, fast, and rewarding</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-[#2D6A4F]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Upload className="w-10 h-10 text-[#2D6A4F]" />
                </div>
                <h3 className="text-xl text-[#212529] mb-3">1. Submit Materials</h3>
                <p className="text-gray-600">
                  Upload photos of your recyclables and get an instant price estimate
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-[#0077B6]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-10 h-10 text-[#0077B6]" />
                </div>
                <h3 className="text-xl text-[#212529] mb-3">2. Schedule Pickup</h3>
                <p className="text-gray-600">
                  Choose a convenient time slot and our driver will collect from your doorstep
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Wallet className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl text-[#212529] mb-3">3. Get Paid</h3>
                <p className="text-gray-600">
                  Receive instant payment after verification directly to your account
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section id="materials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-[#212529] mb-4">Material Price List</h2>
            <p className="text-xl text-gray-600">Competitive rates for all recyclable materials</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {materials.map((material) => (
              <Card key={material.name} className="overflow-hidden hover:shadow-xl transition-all hover:scale-105">
                <div className="aspect-video overflow-hidden bg-gray-100">
                  <ImageWithFallback 
                    src={material.image}
                    alt={material.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="text-3xl mb-2">{material.icon}</div>
                  <h3 className="text-lg text-[#212529] mb-2">{material.name}</h3>
                  <p className="text-2xl text-[#2D6A4F]">{material.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg"
              className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
              onClick={() => navigate('/register')}
            >
              Start Recycling Now
            </Button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-4 bg-[#2D6A4F] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Recycle className="w-8 h-8" />
              </div>
              <p className="text-4xl md:text-5xl mb-2">5,000+</p>
              <p className="text-xl text-white/80">Tons Recycled</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <p className="text-4xl md:text-5xl mb-2">15,000+</p>
              <p className="text-xl text-white/80">Happy Users</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8" />
              </div>
              <p className="text-4xl md:text-5xl mb-2">25,000+</p>
              <p className="text-xl text-white/80">Trees Saved</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-[#212529] mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-600">Join thousands of satisfied recyclers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <ImageWithFallback 
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-[#212529]">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-[#212529] mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  <span className="text-[#212529]">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#2D6A4F] to-[#0077B6] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 text-white/90">
            Join RecycleHub today and start earning while saving the planet
          </p>
          <Button 
            size="lg" 
            className="bg-white text-[#2D6A4F] hover:bg-white/90"
            onClick={() => navigate('/register')}
          >
            Create Free Account
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#212529] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-[#2D6A4F] rounded-lg flex items-center justify-center">
                  <Leaf className="w-6 h-6" />
                </div>
                <span className="text-xl">RecycleHub</span>
              </div>
              <p className="text-gray-400">
                Making recycling easy, profitable, and sustainable for everyone.
              </p>
            </div>

            <div>
              <h4 className="mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">How It Works</a></li>
                <li><a href="#" className="hover:text-white">Materials</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>support@recyclehub.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+91 1800-123-4567</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Mumbai, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 RecycleHub. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-[#2D6A4F] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-[#2D6A4F] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-[#2D6A4F] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
