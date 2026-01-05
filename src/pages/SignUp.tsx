import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { UserTypeCard } from "@/components/ui/user-type-card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { 
  Sprout, 
  ArrowLeft, 
  ArrowRight, 
  Tractor, 
  ShoppingCart, 
  Store,
  Eye,
  EyeOff,
  Camera,
  MapPin
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { z } from "zod";

type UserType = "farmer" | "buyer" | "vendor" | null;
type Step = "type" | "details" | "location";

const signUpSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default function SignUp() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signUp, user, isLoading: authLoading } = useAuth();
  
  const [step, setStep] = useState<Step>("type");
  const [userType, setUserType] = useState<UserType>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  // Redirect if already logged in
  useEffect(() => {
    if (user && !authLoading) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, authLoading, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleNextStep = () => {
    if (step === "type" && !userType) {
      toast({
        title: "Please select a user type",
        description: "Choose whether you're a Farmer, Buyer, or Vendor",
        variant: "destructive",
      });
      return;
    }
    
    if (step === "type") setStep("details");
    else if (step === "details") {
      // Validate details before proceeding
      const result = signUpSchema.safeParse(formData);
      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
        return;
      }
      setStep("location");
    }
  };

  const handlePrevStep = () => {
    if (step === "details") setStep("type");
    else if (step === "location") setStep("details");
    else navigate("/welcome");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!acceptedTerms) {
      toast({
        title: "Accept Terms",
        description: "Please accept the Terms and Conditions to continue",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    const { error } = await signUp(formData.email, formData.password, {
      full_name: formData.fullName,
      user_type: userType || 'farmer',
    });

    if (error) {
      setIsLoading(false);
      
      // Handle specific error cases
      if (error.message.includes('already registered')) {
        toast({
          title: "Account exists",
          description: "An account with this email already exists. Please sign in instead.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Sign up failed",
          description: error.message,
          variant: "destructive",
        });
      }
      return;
    }

    setIsLoading(false);
    toast({
      title: "Account created!",
      description: "Please check your email to verify your account",
    });
    navigate("/signin");
  };

  const requestLocationPermission = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          toast({
            title: "Location enabled",
            description: "We'll use your location to show nearby services",
          });
        },
        (error) => {
          toast({
            title: "Location access denied",
            description: "You can enable it later in settings",
            variant: "destructive",
          });
        }
      );
    }
  };

  if (authLoading) {
    return (
      <Layout>
        <div className="flex-1 flex items-center justify-center min-h-[400px]">
          <LoadingSpinner size="lg" text="Loading..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePrevStep}
            className="mr-4"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-heading font-semibold text-lg">Create Account</h1>
            <p className="text-xs text-muted-foreground">
              Step {step === "type" ? 1 : step === "details" ? 2 : 3} of 3
            </p>
          </div>
          <Sprout className="h-8 w-8 text-primary" />
        </div>
        
        {/* Progress Bar */}
        <div className="h-1 bg-muted">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{
              width: step === "type" ? "33%" : step === "details" ? "66%" : "100%",
            }}
          />
        </div>
      </div>

      <div className="flex-1 p-6">
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center min-h-[400px]">
            <LoadingSpinner size="lg" text="Creating your account..." />
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Step 1: User Type Selection */}
            {step === "type" && (
              <div className="space-y-6 animate-slide-up">
                <div className="text-center mb-8">
                  <h2 className="font-heading text-2xl font-bold text-foreground">
                    Who are you?
                  </h2>
                  <p className="text-muted-foreground mt-2">
                    Select how you'll use Agriconnect
                  </p>
                </div>

                <div className="grid gap-4">
                  <UserTypeCard
                    icon={Tractor}
                    title="Farmer"
                    description="Grow crops and sell produce directly to buyers"
                    selected={userType === "farmer"}
                    onClick={() => setUserType("farmer")}
                  />
                  <UserTypeCard
                    icon={ShoppingCart}
                    title="Buyer"
                    description="Purchase agricultural products directly from farmers"
                    selected={userType === "buyer"}
                    onClick={() => setUserType("buyer")}
                  />
                  <UserTypeCard
                    icon={Store}
                    title="Vendor"
                    description="Sell farming products, seeds, and equipment"
                    selected={userType === "vendor"}
                    onClick={() => setUserType("vendor")}
                  />
                </div>
              </div>
            )}

            {/* Step 2: Personal Details */}
            {step === "details" && (
              <div className="space-y-6 animate-slide-up">
                <div className="text-center mb-8">
                  <h2 className="font-heading text-2xl font-bold text-foreground">
                    Your Details
                  </h2>
                  <p className="text-muted-foreground mt-2">
                    Tell us a bit about yourself
                  </p>
                </div>

                {/* Profile Photo Upload */}
                <div className="flex justify-center mb-6">
                  <button
                    type="button"
                    className="relative w-24 h-24 rounded-full bg-muted border-2 border-dashed border-border hover:border-primary transition-colors flex items-center justify-center"
                  >
                    <Camera className="h-8 w-8 text-muted-foreground" />
                    <span className="absolute -bottom-6 text-xs text-muted-foreground">
                      Add photo
                    </span>
                  </button>
                </div>

                <div className="space-y-4 mt-8">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className={`mt-1.5 h-12 ${errors.fullName ? 'border-destructive' : ''}`}
                    />
                    {errors.fullName && (
                      <p className="text-sm text-destructive mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`mt-1.5 h-12 ${errors.email ? 'border-destructive' : ''}`}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number (Optional)</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="mt-1.5 h-12"
                    />
                  </div>

                  <div>
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        className={`mt-1.5 h-12 pr-12 ${errors.password ? 'border-destructive' : ''}`}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 -translate-y-1/2"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                    {errors.password && (
                      <p className="text-sm text-destructive mt-1">{errors.password}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                      className={`mt-1.5 h-12 ${errors.confirmPassword ? 'border-destructive' : ''}`}
                    />
                    {errors.confirmPassword && (
                      <p className="text-sm text-destructive mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Location & Terms */}
            {step === "location" && (
              <div className="space-y-6 animate-slide-up">
                <div className="text-center mb-8">
                  <h2 className="font-heading text-2xl font-bold text-foreground">
                    Almost Done!
                  </h2>
                  <p className="text-muted-foreground mt-2">
                    Enable location for better recommendations
                  </p>
                </div>

                {/* Location Permission Card */}
                <button
                  type="button"
                  onClick={requestLocationPermission}
                  className="w-full p-6 bg-card rounded-xl border-2 border-dashed border-border hover:border-primary transition-all flex flex-col items-center gap-4"
                >
                  <div className="p-4 bg-primary/10 rounded-full">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground">
                      Enable Location
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Find nearby vendors, markets, and get local crop recommendations
                    </p>
                  </div>
                </button>

                {/* Terms and Conditions */}
                <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                  <Checkbox
                    id="terms"
                    checked={acceptedTerms}
                    onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
                    className="mt-1"
                  />
                  <label htmlFor="terms" className="text-sm text-muted-foreground">
                    I agree to the{" "}
                    <Link to="/terms" className="text-primary hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-primary hover:underline">
                      Privacy Policy
                    </Link>
                  </label>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-8 space-y-4">
              {step !== "location" ? (
                <Button
                  type="button"
                  size="lg"
                  className="w-full h-14 text-lg"
                  onClick={handleNextStep}
                >
                  Continue
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-lg"
                  disabled={!acceptedTerms || isLoading}
                >
                  Create Account
                </Button>
              )}

              {step === "type" && (
                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/signin" className="text-primary hover:underline font-medium">
                    Sign In
                  </Link>
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </Layout>
  );
}
