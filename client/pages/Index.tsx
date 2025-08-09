import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Target, 
  TrendingUp, 
  Users, 
  Shield, 
  Heart,
  BookOpen,
  Calendar,
  BarChart3,
  Star,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 via-white to-wisdom-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-sage-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 sage-gradient rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-sage-600 to-wisdom-600 bg-clip-text text-transparent">
                SageFlow
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-sage-600 transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-sage-600 transition-colors">How it Works</a>
              <a href="#testimonials" className="text-gray-600 hover:text-sage-600 transition-colors">Reviews</a>
              <Button variant="outline" className="border-sage-300 text-sage-600 hover:bg-sage-50">
                Login
              </Button>
              <Link to="/signup">
                <Button className="bg-sage-500 hover:bg-sage-600 text-white">
                  Get Started
                </Button>
              </Link>
            </div>

            <div className="md:hidden">
              <Link to="/signup">
                <Button size="sm" className="bg-sage-500 hover:bg-sage-600 text-white">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <Badge className="mb-6 bg-sage-100 text-sage-700 border-sage-200">
              🎓 Trusted by 10,000+ Students
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-sage-600 via-wisdom-600 to-growth-600 bg-clip-text text-transparent">
                Your Wellbeing,
              </span>
              <br />
              <span className="text-gray-900">Your Success</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              SageFlow combines mental health support, habit tracking, and academic profiling 
              to help students thrive both personally and academically.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link to="/signup">
                <Button size="lg" className="bg-sage-500 hover:bg-sage-600 text-white px-8 py-3 text-lg">
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-sage-300 text-sage-600 hover:bg-sage-50 px-8 py-3 text-lg">
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4 text-growth-500" />
                <span>Free to Start</span>
              </div>
              <div className="flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4 text-growth-500" />
                <span>Privacy Protected</span>
              </div>
              <div className="flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4 text-growth-500" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Thrive
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A comprehensive platform designed specifically for students aged 10-18
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-sage-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-sage-100 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-sage-600" />
                </div>
                <CardTitle className="text-sage-900">Mental Health Support</CardTitle>
                <CardDescription>
                  Access guided meditation, mood tracking, and professional counseling resources
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-growth-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-growth-100 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-growth-600" />
                </div>
                <CardTitle className="text-growth-900">Habit Tracking</CardTitle>
                <CardDescription>
                  Build positive routines with our intelligent habit tracking and streak rewards
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-wisdom-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-wisdom-100 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-wisdom-600" />
                </div>
                <CardTitle className="text-wisdom-900">Academic Profiling</CardTitle>
                <CardDescription>
                  Personalized study plans and academic insights to maximize your potential
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-energy-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-energy-100 rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-energy-600" />
                </div>
                <CardTitle className="text-energy-900">Smart Scheduling</CardTitle>
                <CardDescription>
                  AI-powered schedule optimization for study, rest, and activities
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-passion-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-passion-100 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-passion-600" />
                </div>
                <CardTitle className="text-passion-900">Progress Analytics</CardTitle>
                <CardDescription>
                  Visualize your growth with detailed insights and progress reports
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-sage-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-sage-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-sage-600" />
                </div>
                <CardTitle className="text-sage-900">Privacy & Safety</CardTitle>
                <CardDescription>
                  Bank-level security with parent controls and professional oversight
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 bg-gradient-to-r from-sage-50 to-wisdom-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple Steps to Success
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started in minutes and see results in days
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-sage-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Create Your Profile</h3>
              <p className="text-gray-600">
                Tell us about your goals, challenges, and preferences to get personalized recommendations
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-growth-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Track & Learn</h3>
              <p className="text-gray-600">
                Use our tools daily to build habits, track mood, and monitor academic progress
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-wisdom-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Achieve Your Goals</h3>
              <p className="text-gray-600">
                Watch as you develop resilience, improve grades, and feel more confident
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-sage-600 to-wisdom-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Student Life?
          </h2>
          <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already thriving with SageFlow
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="bg-white text-sage-600 hover:bg-sage-50 px-8 py-3 text-lg">
                Start Free Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-sage-600 px-8 py-3 text-lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 sage-gradient rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">SageFlow</span>
            </div>
            
            <div className="flex space-x-6 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SageFlow. All rights reserved. Empowering students worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
