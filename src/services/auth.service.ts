import { useMutation, useQuery } from "@tanstack/react-query";
import {
  signUp,
  login,
  googleLogin,
  facebookLogin,
  facebookConnectCallback,
  facebookPost,
  updateUser,
  updatePassword,
  getUserDetails,
  getAllUserDetails,
  getAllWorkspaceByUserId,
  getUserDetailsByToken,
  tempUserSignUp,
  registerTempUser,
  logoutUser,
  superAdminLogin,
  demoLogin,
  demoSuperAdminLogin,
  UpdateUserData,
  UpdatePasswordData,
} from "@/routes/auth.api";

export const UseRegisterTempUser = () =>
  useMutation({
    mutationFn: registerTempUser,
  });

// Temp user sign up
export const useSignUpTempUser = () =>
  useMutation({
    mutationFn: tempUserSignUp,
  });

//  Sign Up
export const useSignUp = () =>
  useMutation({
    mutationFn: signUp,
  });

//  Login
export const useLogin = () =>
  useMutation({
    mutationFn: login,
  });

//  Google Login
export const useGoogleLogin = () =>
  useMutation({
    mutationFn: googleLogin,
  });

//  Facebook Login
export const useFacebookLogin = () =>
  useMutation({
    mutationFn: facebookLogin,
  });

//  Facebook Connect Callback
export const useFacebookConnectCallback = () =>
  useMutation({
    mutationFn: ({ code, state }: { code: string; state?: string }) =>
      facebookConnectCallback(code, state),
  });

//  Facebook Post
export const useFacebookPost = () =>
  useMutation({
    mutationFn: facebookPost,
  });

//  Update User
export const useUpdateUser = () =>
  useMutation({
    mutationFn: ({ userId, data }: { userId: string; data: UpdateUserData }) =>
      updateUser(userId, data),
  });

//  Update Password
export const useUpdatePassword = () =>
  useMutation({
    mutationFn: ({
      userId,
      data,
    }: {
      userId: string;
      data: UpdatePasswordData;
    }) => updatePassword(userId, data),
  });

//  Get User Details (by token)
export const useUserDetails = (token: string) =>
  useQuery({
    queryKey: ["userDetails", token],
    queryFn: () => getUserDetails(token),
    enabled: !!token, // only run if token is present
  });

// Get All Users
export const useAllUserDetails = () =>
  useQuery({
    queryKey: ["allUsers"],
    queryFn: getAllUserDetails,
  });

// Get All Workspaces
export const useAllWorkspaceByUserId = (userId: string) =>
  useQuery({
    queryKey: ["workspaceByUser", userId],
    queryFn: () => getAllWorkspaceByUserId(userId),
    enabled: !!userId,
  });

// // Token verification
// export const useUserDetailsByToken = (token: string) =>
//   useQuery({
//     queryKey: ["userByToken", token],
//     queryFn: () => getUserDetailsByToken(token!),
//     enabled: !!token,
//   });

//  Update User
export const useUserDetailsByToken = () =>
  useMutation({
    mutationFn: getUserDetailsByToken,
  });

//  Logout User
export const useLogoutUser = () =>
  useMutation({
    mutationFn: logoutUser,
  });

// SuperAdmin Login
export const useSuperAdminLogin = () =>
  useMutation({
    mutationFn: superAdminLogin,
  });

// Demo Login
export const useDemoLogin = () =>
  useMutation({
    mutationFn: demoLogin,
  });

// Demo SuperAdmin Login
export const useDemoSuperAdminLogin = () =>
  useMutation({
    mutationFn: demoSuperAdminLogin,
  });
