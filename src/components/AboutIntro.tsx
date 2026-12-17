"use client";
import { setLanguage, useLanguage, useT } from "@/lib/language";

const text = {
  en: [
    "I am an Information Technology graduate from Indonesia. I currently work as a technical writer and manual QA tester at PT Maxxima Innovative Engineering, where I prepare documentation, test software and report defects.",
    "Before that, I entered and checked data for two organisations as a freelancer, and supported classes at Telkom University as a teaching assistant.",
    "These roles have one thing in common: other people depend on the information being correct and easy to find. I enjoy that kind of work, whether the result is a user manual, a bug report or a clean spreadsheet.",
  ],
  id: [
    "Saya lulusan Teknologi Informasi dari Indonesia. Saat ini saya bekerja sebagai technical writer dan penguji perangkat lunak manual di PT Maxxima Innovative Engineering. Saya menyusun dokumentasi, menguji perangkat lunak, dan melaporkan bug.",
    "Sebelumnya, saya bekerja lepas sebagai petugas entri dan pemeriksa data untuk dua organisasi, serta menjadi asisten pengajar di Telkom University.",
    "Semua peran tersebut memiliki satu kesamaan: orang lain membutuhkan informasi yang benar dan mudah ditemukan. Saya menikmati pekerjaan seperti itu, baik hasilnya berupa panduan pengguna, laporan bug, maupun spreadsheet yang rapi.",
  ],
};

export function AboutIntro() {
  // The same setting as the language control in the menu.
  const lang = useLanguage();
  const t = useT();
  return (
    <div className="section">
      <div className="chips" role="group" aria-label={t("Language")}>
        <button type="button" className="chip" aria-pressed={lang === "en"} onClick={() => setLanguage("en")}>English</button>
        <button type="button" className="chip" lang="id" aria-pressed={lang === "id"} onClick={() => setLanguage("id")}>Bahasa Indonesia</button>
      </div>
      <div className="prose" lang={lang}>{text[lang].map((p) => <p key={p}>{p}</p>)}</div>
    </div>
  );
}
