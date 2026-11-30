export type RitualPreset = { name: string; note: string; time: string; category: string; icon: string; color: string; bg: string };

export const ritualPresets: RitualPreset[] = [
  { name: "Morning pages", note: "Write freely for 10 minutes", time: "07:00", category: "Mindfulness", icon: "waves", color: "#8575e8", bg: "#f0edff" },
  { name: "Plan the day", note: "Choose your three priorities", time: "07:30", category: "Planning", icon: "target", color: "#7768e8", bg: "#f0edff" },
  { name: "Move your body", note: "A walk, stretch, or workout", time: "08:00", category: "Wellbeing", icon: "activity", color: "#379b88", bg: "#e5f5f0" },
  { name: "Read a few pages", note: "Learn something at your pace", time: "08:30", category: "Learning", icon: "book", color: "#6684be", bg: "#edf2fc" },
  { name: "Quiet breathing", note: "Five minutes to reset", time: "09:00", category: "Mindfulness", icon: "wind", color: "#51a893", bg: "#e9f6f1" },
  { name: "Single-task focus", note: "One thing, no distractions", time: "09:30", category: "Focus", icon: "focus", color: "#7969df", bg: "#f0edff" },
  { name: "Take a real break", note: "Step away from the screen", time: "11:00", category: "Wellbeing", icon: "sun", color: "#d38c5f", bg: "#fff2e7" },
  { name: "Write a gratitude note", note: "Notice one good thing", time: "12:30", category: "Mindfulness", icon: "heart", color: "#d27d91", bg: "#fceef1" },
  { name: "Learn something new", note: "Ten minutes of curiosity", time: "13:00", category: "Learning", icon: "book", color: "#6684be", bg: "#edf2fc" },
  { name: "Connect with someone", note: "Send a thoughtful message", time: "15:00", category: "Relationships", icon: "heart", color: "#d27d91", bg: "#fceef1" },
  { name: "Afternoon walk", note: "Get some daylight and air", time: "16:00", category: "Wellbeing", icon: "activity", color: "#379b88", bg: "#e5f5f0" },
  { name: "Review your priorities", note: "Adjust with intention", time: "17:00", category: "Planning", icon: "target", color: "#7768e8", bg: "#f0edff" },
  { name: "Tidy your workspace", note: "Reset your space for tomorrow", time: "18:00", category: "Planning", icon: "sparkles", color: "#a17bbf", bg: "#f5eff9" },
  { name: "Screen-free evening", note: "Make room to unwind", time: "20:30", category: "Wellbeing", icon: "moon", color: "#697bb8", bg: "#edf0fa" },
  { name: "Reflect on the day", note: "What went well? What did you learn?", time: "21:00", category: "Mindfulness", icon: "waves", color: "#8575e8", bg: "#f0edff" },
  { name: "Prepare for tomorrow", note: "Make the morning easier", time: "21:15", category: "Planning", icon: "target", color: "#7768e8", bg: "#f0edff" },
];
