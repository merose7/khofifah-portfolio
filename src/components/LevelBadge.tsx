import type { Level } from "@/content/profile";

const tones: Record<Level, string> = { "Professional Experience": "green", "Practical Project Experience": "blue", "Familiar With": "", "Currently Developing": "amber" };
export const LevelBadge = ({ level, label = level }: { level: Level; label?: string }) => <span className={`badge ${tones[level]}`}>{label}</span>;
