import { useMutation } from "@tanstack/react-query";
import {
  twitterAuthorization,
  twitterCallback,
  linkedInAuthorization,
  linkedInCallback,
  facebookAuthorization,
  facebookCallback,
} from "@/routes/social-media-platforms.api";

export const useTwitterAuthorization = () =>
  useMutation({
    mutationFn: twitterAuthorization,
  });

export const useTwitterCallback = () =>
  useMutation({
    mutationFn: twitterCallback,
  });

export const useLinkedInAuthorization = () =>
  useMutation({
    mutationFn: linkedInAuthorization,
  });

export const useLinkedInCallback = () =>
  useMutation({
    mutationFn: linkedInCallback,
  });

export const useFacebookAuthorization = () =>
  useMutation({
    mutationFn: facebookAuthorization,
  });

export const useFacebookCallback = () =>
  useMutation({
    mutationFn: facebookCallback,
  });
