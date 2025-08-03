// src/pages/Signup.jsx
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useRegisterUserMutation } from "@/Features/api/authApi";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

const Signup = () => {
  const [signupInput, setSignupInput] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [registerUser, { isLoading }] = useRegisterUserMutation();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (signupInput.password !== signupInput.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }

    try {
      const response = await registerUser({
        name: signupInput.name,
        email: signupInput.email,
        password: signupInput.password
      }).unwrap();

      toast.success(response.message || "Registration successful!");
      navigate("/login");
    } catch (error) {
      toast.error(error?.data?.message || "Registration failed");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignupInput(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl rounded-xl overflow-hidden border-0">
        <CardHeader className="text-center p-8 pb-6">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-gray-900">EduLynk</h1>
            <CardDescription className="text-lg text-gray-600 mt-2">
              Join Our Learning Community
            </CardDescription>
          </div>
          <CardTitle className="text-xl font-semibold">
            Create Your Account
          </CardTitle>
        </CardHeader>

        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={signupInput.name}
                onChange={handleChange}
                placeholder="Ruth Bay"
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={signupInput.email}
                onChange={handleChange}
                placeholder="ruth@example.com"
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={signupInput.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={signupInput.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="h-11"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-11 bg-blue-600 hover:bg-blue-700"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : "Sign Up"}
            </Button>

            <div className="text-center text-sm mt-4">
              Already have an account?{" "}
              <Link 
                to="/login" 
                className="font-medium text-blue-600 hover:underline"
              >
                Log in
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;
