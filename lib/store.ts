import { create } from "zustand";
import { type AnonymousIdentity } from "./identities";

export interface Message {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  timestamp: number;
  isMine: boolean;
}

export interface MatchUser {
  id: string;
  name: string;
  avatarColor: string;
  avatarLetter: string;
}

export interface BottleMessage {
  id: string;
  text: string;
  senderName: string;
  timestamp: number;
}

export interface LostFoundPost {
  id: string;
  title: string;
  content: string;
  authorName: string;
  timestamp: number;
  contactInfo: string;
}

export type AppView = "landing" | "matching" | "chat";

interface AppState {
  identity: AnonymousIdentity | null;
  setIdentity: (id: AnonymousIdentity) => void;

  view: AppView;
  setView: (v: AppView) => void;
  matchedUser: MatchUser | null;
  setMatchedUser: (u: MatchUser | null) => void;
  messages: Message[];
  addMessage: (m: Message) => void;
  clearMessages: () => void;

  isVip: boolean;
  setVip: (v: boolean) => void;
  preferredGender: string;
  setPreferredGender: (g: string) => void;
  minAge: number;
  setMinAge: (a: number) => void;
  maxAge: number;
  setMaxAge: (a: number) => void;

  bottles: BottleMessage[];
  setBottles: (b: BottleMessage[]) => void;

  lostFoundPosts: LostFoundPost[];
  setLostFoundPosts: (p: LostFoundPost[]) => void;

  isSearching: boolean;
  setIsSearching: (s: boolean) => void;

  showReportModal: boolean;
  setShowReportModal: (s: boolean) => void;

  resetChat: () => void;
}

export const useStore = create<AppState>((set) => ({
  identity: null,
  setIdentity: (identity) => set({ identity }),

  view: "landing",
  setView: (view) => set({ view }),
  matchedUser: null,
  setMatchedUser: (matchedUser) => set({ matchedUser }),
  messages: [],
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  clearMessages: () => set({ messages: [] }),

  isVip: false,
  setVip: (isVip) => set({ isVip }),
  preferredGender: "all",
  setPreferredGender: (preferredGender) => set({ preferredGender }),
  minAge: 18,
  setMinAge: (minAge) => set({ minAge }),
  maxAge: 60,
  setMaxAge: (maxAge) => set({ maxAge }),

  bottles: [],
  setBottles: (bottles) => set({ bottles }),

  lostFoundPosts: [],
  setLostFoundPosts: (lostFoundPosts) => set({ lostFoundPosts }),

  isSearching: false,
  setIsSearching: (isSearching) => set({ isSearching }),

  showReportModal: false,
  setShowReportModal: (showReportModal) => set({ showReportModal }),

  resetChat: () =>
    set({
      view: "landing",
      matchedUser: null,
      messages: [],
      isSearching: false,
    }),
}));
