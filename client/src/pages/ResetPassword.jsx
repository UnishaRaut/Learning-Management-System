// src/pages/ResetPassword.jsx
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useResetPasswordMutation } from "@/Features/api/authApi";
import { Loader2 } from "lucide-react";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [passwords, setPasswords] = useState({
    password: "",
    confirmPassword: "",
  });
  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const handleReset = async (e) => {
    e.preventDefault();

    if (!passwords.password || !passwords.confirmPassword) {
      toast.error("Please fill in both password fields");
      return;
    }

    if (passwords.password !== passwords.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }

    try {
      const res = await resetPassword({
        token,
        password: passwords.password,
      }).unwrap();

      toast.success(res?.message || "Password reset successfully!");
      setPasswords({ password: "", confirmPassword: "" });
      navigate("/login");
    } catch (err) {
      toast.error(err?.data?.message || "Password reset failed");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl rounded-xl overflow-hidden border-0">
        <CardHeader className="text-center p-8 pb-6">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-gray-900">EduLynk</h1>
            <CardDescription className="text-lg text-gray-600 mt-2">
              Set Your New Password
            </CardDescription>
          </div>
          <CardTitle className="text-xl font-semibold">
            Reset Password
          </CardTitle>
        </CardHeader>

        <CardContent className="px-8 pb-8">
          <form onSubmit={handleReset} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">New Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={passwords.password}
                onChange={handleChange}
                placeholder="Enter your new password"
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
                value={passwords.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your new password"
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
                  Resetting...
                </>
              ) : (
                "Reset Password"
              )}
            </Button>

            <div className="text-center text-sm mt-4">
              Back to{" "}
              <Link
                to="/login"
                className="font-medium text-blue-600 hover:underline"
              >
                Login
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResetPassword;
