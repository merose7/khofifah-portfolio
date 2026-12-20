import {
  ArrowRight, Bot, Briefcase, Bug, CircleCheck, CircleDashed, CircleX, ClipboardCheck, Database, Download,
  ExternalLink, FileText, FolderKanban, House, Layers, Mail, Menu, Moon, PenLine, Pencil, Play,
  Plus, RotateCcw, HandHeart, Award, Search, Sun, Trash2, TriangleAlert, UserRound, X, ArrowUpDown, ArrowUp, ArrowDown, SquareCheckBig, LogOut, Files, CodeXml,
} from "lucide-react";

const icons = {
  home: House, projects: FolderKanban, skills: Layers, writing: PenLine, qa: ClipboardCheck, ai: Bot, data: Database,
  documents: Files, about: UserRound, contact: Mail, arrow: ArrowRight, download: Download, external: ExternalLink,
  file: FileText, menu: Menu, close: X, sun: Sun, moon: Moon, pass: CircleCheck, fail: CircleX, none: CircleDashed,
  bug: Bug, play: Play, plus: Plus, reset: RotateCcw, search: Search, trash: Trash2, edit: Pencil, warn: TriangleAlert,
  work: Briefcase, sort: ArrowUpDown, up: ArrowUp, down: ArrowDown, heart: HandHeart, award: Award, tick: SquareCheckBig, out: LogOut, code: CodeXml,
};

/** Brand marks. lucide-react no longer ships logos, so the official shapes are drawn here. */
const brands = {
  github: "M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3",
  linkedin: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
};
export type IconName = keyof typeof icons | keyof typeof brands;

export function Icon({ name }: { name: IconName }) {
  if (name in brands) {
    return <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={brands[name as keyof typeof brands]} /></svg>;
  }
  const C = icons[name as keyof typeof icons];
  return <C className="icon" aria-hidden="true" strokeWidth={2} />;
}
