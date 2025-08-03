import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import Course from "./Course";
import MyCertificates from "./MyCertificates";
import {
  useLoadUserQuery,
  useUpdateUserMutation,
} from "@/Features/api/authApi";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [name, setName] = useState("");
  const [profilePhoto, setProfilePhoto] = useState("");
  const navigate = useNavigate();

  const { data, isLoading, refetch } = useLoadUserQuery();
  const [
    updateUser,
    {
      data: updateUserData,
      isLoading: updateUserIsLoading,
      isError,
      error,
      isSuccess,
    },
  ] = useUpdateUserMutation();

  const onChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) setProfilePhoto(file);
  };

  const updateUserHandler = async () => {
    const formData = new FormData();
    formData.append("name", name);
    if (profilePhoto) formData.append("profilePhoto", profilePhoto);
    await updateUser(formData);
  };

  useEffect(() => {
    refetch();
  }, []);

  const user = data?.user;

  useEffect(() => {
    if (user) {
      setName(user.name || "");
    }
  }, [user]);

  useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success(updateUserData?.message || "Profile updated successfully");
    }
    if (isError) {
      toast.error(error?.data?.message || "Failed to update profile");
    }
  }, [error, updateUserData, isSuccess, isError]);

  if (isLoading || !user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-6 mt-16"
    >
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 ">
        {/* Profile Card */}
        <Card className="w-full lg:w-1/3 h-fit sticky top-20">
          <CardHeader>
            <CardTitle className="text-2xl font-bold tracking-tight text-indigo-600">
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center space-y-6">
              <div className="relative group">
                <Avatar className="h-36 w-36 border-4 border-white shadow-lg">
                  <AvatarImage
                    src={
                      user.photoURL ||
                      "https://randomuser.me/api/portraits/women/65.jpg"
                    }
                    alt="@user"
                    className="object-cover"
                  />
                  <AvatarFallback className="text-4xl font-medium">
                    {user.name?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 bg-black bg-opacity-30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Label
                    htmlFor="photo-upload"
                    className="cursor-pointer text-white text-sm font-medium"
                  >
                    Change
                  </Label>
                </div>
              </div>

              <div className="w-full space-y-4">
                <div className="space-y-1">
                  <Label className="text-sm font-medium text-muted-foreground">
                    Full Name
                  </Label>
                  <p className="text-lg font-medium truncate">{user.name}</p>
                </div>

                <div className="space-y-1">
                  <Label className="text-sm font-medium text-muted-foreground">
                    Email
                  </Label>
                  <p className="text-lg font-medium truncate">{user.email}</p>
                </div>

                <div className="space-y-1">
                  <Label className="text-sm font-medium text-muted-foreground">
                    Role
                  </Label>
                  <Badge variant="secondary" className="text-sm capitalize">
                    {user.role}
                  </Badge>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      className="w-full mt-4 border-indigo-600 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-900/20"
                      variant="outline"
                    >
                      Edit Profile
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Edit Profile</DialogTitle>
                      <DialogDescription>
                        Make changes to your profile here. Click save when
                        you're done.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="photo">Profile Photo</Label>
                        <Input
                          id="photo"
                          onChange={onChangeHandler}
                          type="file"
                          accept="image/*"
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancel</Button>
                      <Button className="bg-indigo-600 hover:bg-blue-600"
                        disabled={updateUserIsLoading}
                        onClick={updateUserHandler}
                      >
                        {updateUserIsLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          "Save Changes"
                        )}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content Tabs */}
        <div className="w-full lg:w-2/3">
          <Tabs defaultValue="courses" className="w-full">
            <TabsList className="grid w-full grid-cols-2 h-12">
              <TabsTrigger value="courses" className="py-2">
                My Courses
              </TabsTrigger>
              <TabsTrigger value="certificates" className="py-2">
                My Certificates
              </TabsTrigger>
            </TabsList>

            <TabsContent value="courses" className="mt-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">Enrolled Courses</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  {user.enrolledCourses?.length === 0 ? (
                    <div className="text-center py-12 space-y-4">
                      <p className="text-muted-foreground">
                        You haven't enrolled in any courses yet
                      </p>
                      <Button
                        onClick={() => navigate("/")}
                        className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 dark:from-indigo-700 dark:to-purple-700 dark:hover:from-indigo-800 dark:hover:to-purple-800 text-white shadow-md"
                      >
                        Browse Courses
                      </Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {user.enrolledCourses?.map((course) => (
                        <motion.div
                          key={course._id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Course course={course} />
                        </motion.div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="certificates" className="mt-6">
              <Card>
                <CardContent className="pt-4 px-0">
                  {" "}
                  {/* Remove horizontal padding */}
                  <div className="w-full overflow-x-auto">
                    <div className="min-w-max px-4 sm:px-6 lg:px-8">
                      {" "}
                      {/* Add horizontal padding here instead */}
                      <MyCertificates />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
