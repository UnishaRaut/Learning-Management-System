import React, { useEffect } from "react";
import { Menu } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useAuth } from '@/hooks/useAuth';
import { AvatarFallback } from "./ui/avatar";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import DarkMode from "@/DarkMode";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { Link, useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "@/Features/api/authApi";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import NotificationBell from "@/components/NotificationBell";
import BestLynkLogo from "@/assets/bestlynk-logo.png";

const Navbar = () => {
  
  const { user, isLoading } = useAuth();
  const [logoutUser, { isSuccess }] = useLogoutUserMutation(); 
  const navigate = useNavigate();

  const logoutHandler = async () => {
  try {
    await logoutUser().unwrap();
    dispatch(userLoggedOut()); 
    toast.success("Logged out successfully");

    navigate("/login", { replace: true });
  } catch (error) {
    toast.error("Logout failed");
  }
};

  useEffect(() => {
    if (isSuccess) {
      toast.success("Logged out successfully");
      navigate("/login");
    }
  }, [isSuccess, navigate]);

  return (
    <div className="h-12 flex items-center bg-white dark:bg-gray-900 text-black dark:text-white border-b border-gray-200 dark:border-gray-700 fixed top-0 left-0 right-0 z-50">
      <div className="w-full max-w-7xl mx-auto px-4">
        <div className="w-full hidden md:flex items-center justify-between">
          {/* Left side */}
          <div className="flex items-center">
            <img
              src={BestLynkLogo}
              alt="BestLynk Logo"
              className="w-12 h-12 object-contain"
            />
            <Link to="/" className="ml-2">
              <h1 className="text-2xl font-bold font-mono tracking-tighter bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Edulynk
              </h1>
            </Link>
          </div>

          {/* Right side */}

          
          <div className="flex items-center gap-4">
            <NotificationBell />
            {isLoading ? (
              <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild className="!static">
                  <Avatar className="cursor-pointer">
                    {user?.photoURL ? (
                      <AvatarImage
                        src={user.photoURL}
                        alt="@user"
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <AvatarFallback className="bg-gray-200 dark:bg-gray-700">
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    )}
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 z-[100]">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator className="h-[1px] bg-gray-200 dark:bg-gray-700 mx-2" />

                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      <Link to="/my-learning">My Learning</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="h-[1px] bg-gray-200 dark:bg-gray-700 mx-2" />

                    <DropdownMenuItem>
                      <Link to="/profile">Edit Profile</Link>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator className="h-[1px] bg-gray-200 dark:bg-gray-700 mx-2" />

                  <DropdownMenuItem>
                    <Link to="/my-certificates">My Certificates</Link>
                  </DropdownMenuItem>

                  {user.role === "instructor" && (
                    <>
                      <DropdownMenuSeparator className="h-[1px] bg-gray-200 dark:bg-gray-700 mx-2" />
                      <DropdownMenuItem>
                        <Link to="/instructor/dashboard">Dashboard</Link>
                      </DropdownMenuItem>
                    </>
                  )}

                  <DropdownMenuSeparator className="h-[1px] bg-gray-200 dark:bg-gray-700 mx-2" />
                  <DropdownMenuItem onClick={logoutHandler}>
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => navigate("/login")}>
                  Login
                </Button>
                <Button
                  onClick={() => navigate("/signup")}
                  className="bg-blue-600 text-white hover:bg-blue-700"
                >
                  Signup
                </Button>
              </div>
            )}

            <DarkMode />
          </div>
        </div>

        {/* Mobile view */}
        <div className="flex md:hidden items-center justify-between w-full">
          <div className="flex items-center">
            <img
              src={BestLynkLogo}
              alt="BestLynk Logo"
              className="w-10 h-10 object-contain"
            />
            <h1 className="text-xl font-bold font-mono tracking-tighter bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent ml-2">
              Edulynk
            </h1>
          </div>
          <MobileNavbar />
        </div>
      </div>
    </div>
  );
};

const MobileNavbar = () => {
  const { user } = useAuth(); // Replace useSelector
  const [logoutUser] = useLogoutUserMutation();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      await logoutUser().unwrap();
      navigate("/login");
    } catch (error) {
      toast.error("Logout failed");
    }
  };


  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size="icon"
          className="rounded-full bg-gray-200 hover:bg-gray-200 !static"
          variant="outline"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col !fixed">
        <SheetHeader className="flex flex-row items-center justify-between mt-2">
          <SheetTitle className="font-mono bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Edulynk
          </SheetTitle>
          <DarkMode />
        </SheetHeader>

        <div className="h-[1px] bg-gray-200 dark:bg-gray-700 w-full my-2" />

        <nav className="flex flex-col space-y-2 mt-4">
          {user ? (
            <>
              <Link
                to="/my-learning"
                className="py-2 px-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                My Learning
              </Link>
              <div className="h-[1px] bg-gray-200 dark:bg-gray-700 w-full" />

              <Link
                to="/profile"
                className="py-2 px-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Edit Profile
              </Link>
              <div className="h-[1px] bg-gray-200 dark:bg-gray-700 w-full" />

              {/* ... other items ... */}
            </>
          ) : (
            <>{/* ... login/signup buttons ... */}</>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default Navbar;
