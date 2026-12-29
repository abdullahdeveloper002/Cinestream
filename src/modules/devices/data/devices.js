import { Laptop, Smartphone, Tablet, Tv } from "lucide-react";

export const DEVICES_COPY = {
  title: "Watch on every screen",
  subtitle:
    "Start an episode on the big screen, pick it up on your phone. Your list, progress and downloads follow you everywhere.",
};

export const DEVICES = [
  { id: "tv", label: "Smart TV", note: "Android TV, Fire TV, Roku", icon: Tv },
  { id: "laptop", label: "Desktop", note: "Any modern browser", icon: Laptop },
  { id: "phone", label: "Phone", note: "iOS & Android apps", icon: Smartphone },
  { id: "tablet", label: "Tablet", note: "Offline downloads", icon: Tablet },
];
