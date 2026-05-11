import {create} from "zustand";

import {currentUser} from "@/mock";
import type {SubscriptionTier, User} from "@/types";

interface UserProfilePayload {
  username: string;
  mobile: string;
}

interface UserStore {
  user: User;
  setUser: (payload: UserProfilePayload) => void;
  updateProfile: (payload: Partial<Pick<User, "fullName" | "role" | "username" | "mobile">>) => void;
  setSubscription: (subscription: SubscriptionTier) => void;
  consumeCredits: (amount: number) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: currentUser,
  setUser: ({username, mobile}) =>
    set((state) => ({
      user: {
        ...state.user,
        username,
        mobile,
      },
    })),
  updateProfile: (payload) =>
    set((state) => ({
      user: {
        ...state.user,
        ...payload,
      },
    })),
  setSubscription: (subscription) =>
    set((state) => ({
      user: {
        ...state.user,
        subscription,
      },
    })),
  consumeCredits: (amount) =>
    set((state) => ({
      user: {
        ...state.user,
        creditsUsed: Math.min(state.user.monthlyCredits, state.user.creditsUsed + amount),
      },
    })),
}));
