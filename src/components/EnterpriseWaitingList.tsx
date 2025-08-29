import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle, ArrowLeft, Home, FileText } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const EnterpriseWaitingList = () => {
  const [formData, setFormData] = useState({
    email: "",
    company: "",
    agreeToUpdates: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const waitingListData = {
        email: formData.email,
        company: formData.company,
        type: 'enterprise', // Specify this is for enterprise twin
        submittedAt: new Date().toISOString(),
      };

      const response = await fetch('/anansiai/api/WaitingList/add-to-waiting-list', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(waitingListData),
      });

      // Read the response body once
      let responseData = null;
      try {
        responseData = await response.json();
      } catch (jsonError) {
        // Handle non-JSON responses
        responseData = { message: 'Server error' };
      }

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert(responseData.message || 'Failed to join waiting list. Please try again.');
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-16">
          <Card className="max-w-lg mx-auto">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-electric-teal to-neural-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">You're on the List!</h3>
              <p className="text-muted-foreground mb-6">
                Thank you for your interest in AnansiAI Enterprise. We'll notify you as soon as it becomes available.
              </p>
              <div className="flex justify-center">
                <Button asChild variant="outline">
                  <Link to="/" className="flex items-center justify-center">
                    <Home className="h-4 w-4 mr-2" />
                    Home
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-16">
        <div className="mb-6">
          <Button asChild variant="ghost" size="sm">
            <Link to="/products/enterprise-twin" className="flex items-center">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Link>
          </Button>
        </div>

        {/* Updated design to match the image */}
        <Card className="max-w-lg mx-auto bg-gradient-to-br from-cyan-50/50 to-blue-50/50 border-0 shadow-lg">
          <CardContent className="p-8">
            {/* Icon and Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Join Enterprise Waiting List
              </h2>
              <p className="text-gray-600">
                Be first to experience Enterprise Twin
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Business Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-cyan-600">
                  Business Email *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="john@company.com"
                  className="h-12 text-base bg-white border-gray-200 focus:border-cyan-400 focus:ring-cyan-400/20 rounded-lg"
                  required
                />
              </div>

              {/* Company Field */}
              <div className="space-y-2">
                <Label htmlFor="company" className="text-sm font-medium text-blue-600">
                  Company *
                </Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                  placeholder="Acme Corp"
                  className="h-12 text-base bg-white border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 rounded-lg"
                  required
                />
              </div>

              {/* Checkbox Agreement */}
              <div className="flex items-start space-x-3 p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg border border-cyan-200">
                <Checkbox
                  id="agreeToUpdates"
                  checked={formData.agreeToUpdates}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, agreeToUpdates: checked as boolean }))}
                  className="mt-1 data-[state=checked]:bg-cyan-500 data-[state=checked]:border-cyan-500"
                />
                <Label htmlFor="agreeToUpdates" className="text-sm text-gray-700 leading-relaxed cursor-pointer">
                  I agree to receive updates about Enterprise Twin development *
                </Label>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting || !formData.agreeToUpdates}
                className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold text-base rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Joining..." : "Join Waiting List"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default EnterpriseWaitingList;
