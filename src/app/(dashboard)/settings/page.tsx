"use client";
import React, { useState, useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Eye, EyeOff, Upload, Check, CheckCircle, XCircle } from "lucide-react";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { useAgencyStore } from "./store/use-agency-store";
import { agencyService } from "@/services/agency.service";
import { useAuthTokenStore } from "@/store/use-auth-token-store";
import { useUpdateUser, useUpdatePassword } from "@/services/auth.service";

const Settings = () => {
  const { user, setUser } = useUserAuthStore();
  const { token } = useAuthTokenStore();
  const { agency, loading, error, fetchAgency, uploadAgencyImage } =
    useAgencyStore();

  const updateUserMutation = useUpdateUser();
  const updatePasswordMutation = useUpdatePassword();

  const [formData, setFormData] = useState({
    name:
      user?.firstName && user?.lastName
        ? `${user.firstName} ${user.lastName}`
        : "Maroof Qureshi",
    email: user?.email || "maroof@gmail.com",
    password: "",
    agencyImage: null as File | null,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isGoogleConnected, setIsGoogleConnected] = useState(true);
  const [showPasswordConfirmation, setShowPasswordConfirmation] =
    useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [imageError, setImageError] = useState(false);
  const agencyFileInputRef = useRef<HTMLInputElement>(null);

  // Get agency image URL (prioritize selected file over stored image)
  const agencyImageUrl = formData.agencyImage
    ? URL.createObjectURL(formData.agencyImage)
    : agency
    ? agencyService.getLatestAgencyImage(agency)
    : "";

  console.log("Agency Image URL:", agencyImageUrl);
  console.log("Agency data:", agency);

  // Generate initials from agency name for avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Handle image load error
  const handleImageError = () => {
    setImageError(true);
  };

  // Get agency name for initials
  const agencyName = agency?.name || "Agency";

  // Fetch agency data on component mount
  useEffect(() => {
    if (user?.agencyId && token) {
      console.log("Fetching agency with ID:", user.agencyId);
      fetchAgency(user.agencyId, token);
    }
  }, [user?.agencyId, token, fetchAgency]);

  // Reset image error when agency data changes or new image is selected
  useEffect(() => {
    setImageError(false);
  }, [agency, formData.agencyImage]);

  // Cleanup object URL to prevent memory leaks
  useEffect(() => {
    return () => {
      if (formData.agencyImage) {
        URL.revokeObjectURL(URL.createObjectURL(formData.agencyImage));
      }
    };
  }, [formData.agencyImage]);

  // Log user object to see what fields are available
  useEffect(() => {
    console.log("🔍 User object in settings:", user);
    console.log("🔍 User ID:", user?.userId);
    console.log(
      "🔍 Available user fields:",
      user ? Object.keys(user) : "No user"
    );
  }, [user]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.match(/^image\/(png|jpg|jpeg)$/)) {
        alert("Please upload a PNG or JPG image only.");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB.");
        return;
      }

      console.log("Selected file:", file.name);
      setFormData((prev) => ({
        ...prev,
        agencyImage: file,
      }));
    }
  };

  const triggerFileInput = () => {
    agencyFileInputRef.current?.click();
  };

  const handleUploadAgencyImage = async () => {
    if (!formData.agencyImage || !user?.agencyId || !token) {
      console.log("Missing required data for upload:", {
        hasFile: !!formData.agencyImage,
        agencyId: user?.agencyId,
        hasToken: !!token,
      });
      return;
    }

    try {
      console.log("Uploading image...");
      await uploadAgencyImage(formData.agencyImage, user.agencyId, token);
      // Reset the file input after successful upload
      setFormData((prev) => ({ ...prev, agencyImage: null }));
      console.log("Image uploaded successfully");
    } catch (error) {
      console.error("Error uploading agency image:", error);
    }
  };

  const saveName = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    if (!user?.userId) {
      setErrorMessage(
        "User ID not available. Please contact support or try logging in again."
      );
      return;
    }

    if (!formData.name.trim()) {
      setErrorMessage("Please enter a valid name");
      return;
    }

    try {
      const nameParts = formData.name.trim().split(" ");
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";

      await updateUserMutation.mutateAsync({
        userId: user.userId,
        data: {
          name: formData.name.trim(),
          firstName,
          lastName,
        },
      });

      if (user) {
        setUser({
          ...user,
          firstName,
          lastName,
          fullName: formData.name.trim(),
        });
      }

      setSuccessMessage("Name saved successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error("Error saving name:", error);
      setErrorMessage("Failed to save name. Please try again.");
      setTimeout(() => setErrorMessage(""), 5000);
    }
  };

  const saveEmail = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    if (!user?.userId) {
      setErrorMessage(
        "User ID not available. Please contact support or try logging in again."
      );
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid email address");
      return;
    }

    try {
      await updateUserMutation.mutateAsync({
        userId: user.userId,
        data: {
          email: formData.email.trim(),
        },
      });

      if (user) {
        setUser({
          ...user,
          email: formData.email.trim(),
        });
      }

      setSuccessMessage("Email saved successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error("Error saving email:", error);
      setErrorMessage("Failed to save email. Please try again.");
      setTimeout(() => setErrorMessage(""), 5000);
    }
  };

  const savePassword = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    if (!user?.userId) {
      setErrorMessage(
        "User ID not available. Please contact support or try logging in again."
      );
      return;
    }

    if (!formData.password.trim()) {
      setErrorMessage("Please enter a new password");
      return;
    }

    if (formData.password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long");
      return;
    }

    if (!showPasswordConfirmation) {
      setShowPasswordConfirmation(true);
      return;
    }

    if (formData.password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please try again.");
      return;
    }

    try {
      await updatePasswordMutation.mutateAsync({
        userId: user.userId,
        data: {
          password: formData.password,
        },
      });

      // Clear the password fields after successful update
      setFormData((prev) => ({ ...prev, password: "" }));
      setConfirmPassword("");
      setShowPasswordConfirmation(false);
      setSuccessMessage("Password saved successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error("Error saving password:", error);
      setErrorMessage("Failed to save password. Please try again.");
      setTimeout(() => setErrorMessage(""), 5000);
    }
  };

  const toggleGoogleConnection = () => {
    setIsGoogleConnected((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="w-full max-w-6xl mx-auto space-y-6">
        {/* Success Message */}
        {successMessage && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-800">
            <CheckCircle className="h-5 w-5" />
            {successMessage}
          </div>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-800">
            <XCircle className="h-5 w-5" />
            {errorMessage}
          </div>
        )}
        {/* Agency Image Card - Only show if user has an agency */}
        {user?.agencyId && (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Agency Image</CardTitle>
              <CardDescription className="text-muted-foreground">
                Upload an image for your agency. The latest uploaded image will
                be displayed.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <div className="mb-4 p-3 bg-destructive/10 text-destructive text-sm rounded-md">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar
                    className={`h-16 w-16 border-2 ${
                      formData.agencyImage
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    }`}
                  >
                    <AvatarImage
                      src={imageError ? "" : agencyImageUrl}
                      alt="Agency"
                      onError={handleImageError}
                    />
                    <AvatarFallback className="text-sm font-medium">
                      {getInitials(agencyName)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <Label className="text-sm font-medium text-foreground">
                      {formData.agencyImage
                        ? "Preview - Click Save to upload"
                        : "Update agency image"}
                    </Label>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formData.agencyImage
                        ? "Image selected. Click 'Save Image' to upload or select a different image."
                        : "PNG or JPG allowed. Maximum size: 5mb"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    onClick={triggerFileInput}
                    size="sm"
                    variant="outline"
                    className="border-border text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload
                  </Button>

                  {formData.agencyImage && (
                    <Button
                      onClick={handleUploadAgencyImage}
                      size="sm"
                      disabled={loading}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      {loading ? "Uploading..." : "Save Image"}
                    </Button>
                  )}

                  <Input
                    ref={agencyFileInputRef}
                    type="file"
                    accept="image/png,image/jpg,image/jpeg"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Basic Information Card */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Basic information</CardTitle>
            <CardDescription className="text-muted-foreground">
              You can change some basic information.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-sm font-medium text-foreground"
              >
                Name
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-ring"
                placeholder="Enter your name"
              />
              <div className="flex justify-end">
                <Button
                  onClick={saveName}
                  size="sm"
                  disabled={updateUserMutation.isPending}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {updateUserMutation.isPending ? "Saving..." : "Save Name"}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-foreground"
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-ring"
                placeholder="Enter your email"
              />
              <div className="flex justify-end">
                <Button
                  onClick={saveEmail}
                  size="sm"
                  disabled={updateUserMutation.isPending}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {updateUserMutation.isPending ? "Saving..." : "Save Email"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Password Card */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              Sign in using password
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Set your password if you want to be able to sign in using
              password. Leave blank to keep your current password unchanged.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-foreground"
              >
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-ring pr-10"
                  placeholder="Enter new password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>

              {showPasswordConfirmation && (
                <div className="space-y-2">
                  <Label
                    htmlFor="confirmPassword"
                    className="text-sm font-medium text-foreground"
                  >
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-ring pr-10"
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
              )}
              <div className="flex justify-end gap-2">
                {showPasswordConfirmation && (
                  <Button
                    onClick={() => {
                      setShowPasswordConfirmation(false);
                      setConfirmPassword("");
                    }}
                    size="sm"
                    variant="outline"
                    className="border-border text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    Cancel
                  </Button>
                )}
                <Button
                  onClick={savePassword}
                  size="sm"
                  disabled={updatePasswordMutation.isPending}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {updatePasswordMutation.isPending
                    ? "Saving..."
                    : showPasswordConfirmation
                    ? "Confirm Password"
                    : "Save Password"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Third Party Accounts Card */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              Third party accounts
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Manage your linked accounts for signing in.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 极狐 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.极狐 84c.87-2.6 3.3-4.53 6.极狐 16-4.53z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Google</p>
                  <p className="text-xs text-muted-foreground">
                    {formData.email}
                  </p>
                </div>
              </div>

              <Button
                onClick={toggleGoogleConnection}
                variant={isGoogleConnected ? "default" : "outline"}
                size="sm"
                className={
                  isGoogleConnected
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border-border text-foreground hover:bg-accent hover:text-accent-foreground"
                }
              >
                {isGoogleConnected ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Connected
                  </>
                ) : (
                  "Connect"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
