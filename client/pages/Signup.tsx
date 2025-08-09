import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Brain, 
  ArrowLeft, 
  ArrowRight, 
  Mail, 
  Lock, 
  User, 
  Calendar,
  GraduationCap,
  Heart,
  Target,
  BookOpen,
  Sparkles,
  Shield,
  Users
} from "lucide-react";

export default function Signup() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    age: "",
    grade: "",
    goals: [] as string[],
    interests: [] as string[],
    parentEmail: ""
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayToggle = (field: 'goals' | 'interests', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const goalOptions = [
    { id: "mental-health", label: "Improve Mental Health", icon: Heart, color: "passion" },
    { id: "academic", label: "Better Academic Performance", icon: GraduationCap, color: "wisdom" },
    { id: "habits", label: "Build Healthy Habits", icon: Target, color: "growth" },
    { id: "time-management", label: "Better Time Management", icon: Calendar, color: "energy" },
    { id: "stress", label: "Manage Stress", icon: Brain, color: "sage" },
    { id: "confidence", label: "Build Confidence", icon: Sparkles, color: "wisdom" }
  ];

  const interestOptions = [
    "Art & Creativity", "Sports & Fitness", "Music", "Reading", "Gaming", 
    "Science", "Technology", "Social Activities", "Nature & Outdoors", "Cooking"
  ];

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
              <span className="text-sm text-gray-600">Already have an account?</span>
              <Button variant="outline" className="border-sage-300 text-sage-600 hover:bg-sage-50">
                Login
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-sage-600 to-wisdom-600 bg-clip-text text-transparent">
              Join SageFlow
            </h1>
            <Badge variant="outline" className="border-sage-300 text-sage-600">
              Step {step} of {totalSteps}
            </Badge>
          </div>
          <Progress value={progress} className="h-2 bg-sage-100" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card className="border-sage-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">
                  {step === 1 && "Create Your Account"}
                  {step === 2 && "Tell Us About Yourself"}
                  {step === 3 && "What Are Your Goals?"}
                  {step === 4 && "Almost Done!"}
                </CardTitle>
                <CardDescription>
                  {step === 1 && "Let's start with the basics"}
                  {step === 2 && "Help us personalize your experience"}
                  {step === 3 && "Choose what you'd like to focus on"}
                  {step === 4 && "Just a few more details"}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Step 1: Account Setup */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <Input
                            id="firstName"
                            placeholder="Enter your first name"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange("firstName", e.target.value)}
                            className="pl-10 focus-ring"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <Input
                            id="lastName"
                            placeholder="Enter your last name"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange("lastName", e.target.value)}
                            className="pl-10 focus-ring"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className="pl-10 focus-ring"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input
                          id="password"
                          type="password"
                          placeholder="Create a strong password"
                          value={formData.password}
                          onChange={(e) => handleInputChange("password", e.target.value)}
                          className="pl-10 focus-ring"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input
                          id="confirmPassword"
                          type="password"
                          placeholder="Confirm your password"
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                          className="pl-10 focus-ring"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Personal Info */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="age">Age</Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <Input
                            id="age"
                            type="number"
                            placeholder="Your age"
                            value={formData.age}
                            onChange={(e) => handleInputChange("age", e.target.value)}
                            className="pl-10 focus-ring"
                            min="10"
                            max="18"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="grade">Grade Level</Label>
                        <div className="relative">
                          <GraduationCap className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <Input
                            id="grade"
                            placeholder="e.g., 9th Grade"
                            value={formData.grade}
                            onChange={(e) => handleInputChange("grade", e.target.value)}
                            className="pl-10 focus-ring"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <Label>What are you most interested in?</Label>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {interestOptions.map((interest) => (
                          <div key={interest} className="flex items-center space-x-2">
                            <Checkbox
                              id={interest}
                              checked={formData.interests.includes(interest)}
                              onCheckedChange={() => handleArrayToggle("interests", interest)}
                            />
                            <Label htmlFor={interest} className="text-sm">{interest}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Goals */}
                {step === 3 && (
                  <div className="space-y-4">
                    <p className="text-gray-600">Select all that apply - we'll customize your experience around these goals:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {goalOptions.map((goal) => {
                        const Icon = goal.icon;
                        const isSelected = formData.goals.includes(goal.id);
                        return (
                          <div
                            key={goal.id}
                            onClick={() => handleArrayToggle("goals", goal.id)}
                            className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                              isSelected
                                ? `border-${goal.color}-300 bg-${goal.color}-50`
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                isSelected ? `bg-${goal.color}-500` : "bg-gray-100"
                              }`}>
                                <Icon className={`w-5 h-5 ${
                                  isSelected ? "text-white" : "text-gray-500"
                                }`} />
                              </div>
                              <span className="font-medium text-gray-900">{goal.label}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 4: Parent/Guardian Info */}
                {step === 4 && (
                  <div className="space-y-4">
                    <div className="bg-sage-50 p-4 rounded-lg border border-sage-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <Shield className="w-5 h-5 text-sage-600" />
                        <h3 className="font-semibold text-sage-900">Privacy & Safety</h3>
                      </div>
                      <p className="text-sm text-sage-700">
                        For students under 18, we require a parent or guardian's email to ensure proper oversight and safety.
                      </p>
                    </div>
                    
                    <div>
                      <Label htmlFor="parentEmail">Parent/Guardian Email (Optional for 18+)</Label>
                      <div className="relative">
                        <Users className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input
                          id="parentEmail"
                          type="email"
                          placeholder="parent@example.com"
                          value={formData.parentEmail}
                          onChange={(e) => handleInputChange("parentEmail", e.target.value)}
                          className="pl-10 focus-ring"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        They'll receive a notification that you've joined SageFlow
                      </p>
                    </div>
                    
                    <div className="space-y-3 pt-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="terms" />
                        <Label htmlFor="terms" className="text-sm">
                          I agree to the <a href="#" className="text-sage-600 hover:underline">Terms of Service</a> and <a href="#" className="text-sage-600 hover:underline">Privacy Policy</a>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="updates" />
                        <Label htmlFor="updates" className="text-sm">
                          I'd like to receive helpful tips and updates about my wellbeing journey
                        </Label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={step === 1}
                    className="border-sage-300 text-sage-600 hover:bg-sage-50"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  
                  {step < totalSteps ? (
                    <Button
                      onClick={nextStep}
                      className="bg-sage-500 hover:bg-sage-600 text-white"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button className="bg-sage-500 hover:bg-sage-600 text-white">
                      Create Account
                      <Sparkles className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <Card className="border-wisdom-200 bg-gradient-to-br from-wisdom-50 to-sage-50">
                <CardHeader>
                  <CardTitle className="text-wisdom-900 flex items-center">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Why Join SageFlow?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-growth-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-white font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Improved Mental Health</h4>
                      <p className="text-sm text-gray-600">Students report 40% better mood stability</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-energy-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-white font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Better Grades</h4>
                      <p className="text-sm text-gray-600">Average GPA improvement of 0.7 points</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-sage-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs text-white font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Healthy Habits</h4>
                      <p className="text-sm text-gray-600">85% of users maintain new habits for 6+ months</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-sage-200">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-sage-600 mb-1">10,000+</div>
                    <div className="text-sm text-gray-600 mb-4">Students Already Thriving</div>
                    <div className="flex items-center justify-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-4 h-4 bg-energy-400 rounded-full" />
                      ))}
                    </div>
                    <div className="text-xs text-gray-500 mt-2">4.9/5 Student Rating</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
