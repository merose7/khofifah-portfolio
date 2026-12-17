import {
  ArrowRight, Bot, Briefcase, Bug, CircleCheck, CircleDashed, CircleX, ClipboardCheck, Database, Download,
  ExternalLink, FileText, FolderKanban, House, Layers, Mail, Menu, Moon, PenLine, Pencil, Play,
  Plus, RotateCcw, Search, Sun, Trash2, TriangleAlert, UserRound, X, ArrowUpDown, ArrowUp, ArrowDown, SquareCheckBig, LogOut, Files, CodeXml,
} from "lucide-react";

const icons = {
  home: House, projects: FolderKanban, skills: Layers, writing: PenLine, qa: ClipboardCheck, ai: Bot, data: Database,
  documents: Files, about: UserRound, contact: Mail, arrow: ArrowRight, download: Download, external: ExternalLink,
  file: FileText, menu: Menu, close: X, sun: Sun, moon: Moon, pass: CircleCheck, fail: CircleX, none: CircleDashed,
  bug: Bug, play: Play, plus: Plus, reset: RotateCcw, search: Search, trash: Trash2, edit: Pencil, warn: TriangleAlert,
  work: Briefcase, sort: ArrowUpDown, up: ArrowUp, down: ArrowDown, tick: SquareCheckBig, out: LogOut, code: CodeXml,
};
export type IconName = keyof typeof icons;

export function Icon({ name }: { name: IconName }) {
  const C = icons[name];
  return <C className="icon" aria-hidden="true" strokeWidth={2} />;
}
