// src/pages/Login.jsx
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useLoginUserMutation } from "@/Features/api/authApi";
import { toast } from "sonner";
import { useNavigate, Link } from "react-router-dom";
import { Loader2 } from "lucide-react";

const Login = () => {
  const [loginInput, setLoginInput] = useState({
    email: "",
    password: "",
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPlaceholders, setShowPlaceholders] = useState({
    email: true,
    password: true
  });

  const [loginUser, { isLoading }] = useLoginUserMutation();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginInput({...loginInput, [name]: value});
    
    // Hide placeholder when user starts typing
    if (value) {
      setShowPlaceholders({...showPlaceholders, [name]: false});
    } else {
      setShowPlaceholders({...showPlaceholders, [name]: true});
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await loginUser(loginInput).unwrap();
      toast.success(response.message || "Login successful");
      navigate("/");
    } catch (error) {
      toast.error(error?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-start pt-16 justify-center p-4">
      <Card className="w-full max-w-md shadow-xl rounded-xl overflow-hidden border-0 mt-4">
        <CardHeader className="text-center p-8 pb-6">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-gray-900">EduLynk</h1>
            <CardDescription className="text-lg text-gray-600 mt-2">
              Empowering Minds, One Click at a Time
            </CardDescription>
          </div>
          <CardTitle className="text-xl font-semibold">
            Login to Your Account
          </CardTitle>
        </CardHeader>

        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={loginInput.email}
                onChange={handleInputChange}
                placeholder={showPlaceholders.email ? "demo@gmail.com" : ""}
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
                value={loginInput.password}
                onChange={handleInputChange}
                placeholder={showPlaceholders.password ? "••••••••" : ""}
                required
                className="h-11"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="remember" 
                  checked={rememberMe}
                  onCheckedChange={() => setRememberMe(!rememberMe)}
                />
                <Label htmlFor="remember">Remember me</Label>
              </div>
              <Link 
                to="/forgot-password" 
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Button 
              type="submit" 
              className="w-full h-11 bg-blue-600 hover:bg-blue-700"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Logging in...
                </>
              ) : "Login"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            Don't have an account?{" "}
            <Link 
              to="/signup" 
              className="font-medium text-blue-600 hover:underline"
            >
              Register
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;