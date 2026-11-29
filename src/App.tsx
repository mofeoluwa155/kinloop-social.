import { useMemo, useState } from "react";

type Tab = "Home" | "Moments" | "Communities" | "Inbox" | "Profile";
type Post = {
  id: number;
  name: string;
  initials: string;
  tone: string;
  time: string;
  topic: string;
  body: string;
  likes: number;
  comments: number;
  liked: boolean;
};

const starterPosts: Post[] = [
  {
    id: 1, name: "Aisha K.", initials: "AK", tone: "lavender", time: "12 min ago",
    topic: "Creative corner", body: "Tiny reminder: you do not have to be brilliant at something to enjoy doing it. I made a very messy sketch today and had the best time.", likes: 28, comments: 6, liked: false
  },
  {
    id: 2, name: "Noah W.", initials: "NW", tone: "mint", time: "34 min ago",
    topic: "Music people", body: "Building a playlist for a long bus journey. What song always makes a normal day feel like a movie?", likes: 19, comments: 11, liked: false
  },
  {
    id: 3, name: "Maya R.", initials: "MR", tone: "peach", time: "1 hr ago",
    topic: "Study lounge", body: "Finished a study session with a friend. We each explained one thing we found difficult, and it finally clicked. Explaining it out loud really helped.", likes: 42, comments: 9, liked: false
  }
];

const communities = [
  { title: "Creative corner", category: "Art, design & making", members: "2.4k", icon: "âœ¦", tone: "lavender", description: "Share projects in progress, experiments and ideas." },
  { title: "Music people", category: "Music & sound", members: "1.8k", icon: "â™«", tone: ¶»§q«^