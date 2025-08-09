import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Brain, 
  ArrowLeft, 
  Construction,
  Lightbulb,
  MessageCircle
} from "lucide-react";

interface PlaceholderProps {
  title: string;
  description: string;
  suggestions?: string[];
}

export default function Placeholder({ 
  title, 
  description, 
  suggestions = [
    "Feature development in progress",
    "Coming soon with amazing functionality",
    "Your feedback helps us prioritize features"
  ] 
}: PlaceholderProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 via-white to-wisdom-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-sage-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 sage-gradient rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-sage-600 to-wisdom-600 bg-clip-text text-transparent">
                SageFlow
              </span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" className="border-sage-300 text-sage-600 hover:bg-sage-50">
                Login
              </Button>
              <Link to="/signup">
                <Button className="bg-sage-500 hover:bg-sage-600 text-white">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Construction className="w-10 h-10 text-sage-600" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {title}
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            {description}
          </p>
          
          <Link to="/">
            <Button className="bg-sage-500 hover:bg-sage-600 text-white">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-sage-200">
            <CardHeader>
              <CardTitle className="flex items-center text-sage-900">
                <Lightbulb className="w-5 h-5 mr-2" />
                What's Coming
              </CardTitle>
              <CardDescription>
                We're working hard to bring you amazing features
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {suggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-sage-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-600">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-wisdom-200">
            <CardHeader>
              <CardTitle className="flex items-center text-wisdom-900">
                <MessageCircle className="w-5 h-5 mr-2" />
                Help Us Build This
              </CardTitle>
              <CardDescription>
                Your input shapes SageFlow's future
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Have ideas for this page? We'd love to hear from you! Continue prompting 
                to help us build the exact features you need.
              </p>
              
              <Button 
                variant="outline" 
                className="w-full border-wisdom-300 text-wisdom-600 hover:bg-wisdom-50"
              >
                Share Your Ideas
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500">
            Want to see specific content here? Keep prompting and we'll build it together!
          </p>
        </div>
      </div>
    </div>
  );
}
