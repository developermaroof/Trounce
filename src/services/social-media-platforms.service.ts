import { useMutation } from "@tanstack/react-query";
import {
  twitterAuthorization,
  twitterCallback,
  linkedInAuthorization,
  linkedInCallback,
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
