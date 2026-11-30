import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Survey & Angket – RUHE Journey",
  description:
    "Bantu kami meningkatkan layanan RUHE dengan mengisi survei singkat ini.",
};

const questions = [
  {
    id: "q1",
    label: "Bagaimana kesan pertama Anda terhadap RUHE?",
    type: "radio" as const,
    options: ["Sangat Memuaskan", "Memuaskan", "Cukup", "Kurang Memuaskan"],
  },
  {
    id: "q2",
    label: "Bagaimana kualitas fasilitas yang diberikan?",
    type: "radio" as const,
    options: ["Sangat Baik", "Baik", "Cukup", "Perlu Peningkatan"],
  },
  {
    id: "q3",
    label: "Apakah Anda merekomendasikan RUHE kepada teman/keluarga?",
    type: "radio" as const,
    options: ["Sangat Mungkin", "Mungkin", "Ragu-ragu", "Tidak Mungkin"],
  },
  {
    id: "q4",
    label: "Paket apa yang Anda ikuti?",
    type: "radio" as const,
    options: ["REGULER", "EXCLUSIVE"],
  },
  {
    id: "q5",
    label: "Saran dan masukan untuk RUHE:",
    type: "textarea" as const,
    options: [],
  },
];

export default function SurveyAngketPage() {
  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white px-5 py-4 shadow-sm">
        <div className="mx-auto flex max-w-[760px] items-center justify-between">
          <Link href="/" className="flex items-center">
            <img
              src="/images/logo-border.png"
              alt="RUHE"
              className="h-10 w-auto object-contain"
            />
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-[#011B6A] hover:underline"
          >
            ← Kembali ke Home
          </Link>
        </div>
      </header>

      <main className="py-16">
        <div className="mx-auto max-w-[760px] px-5">
          {/* Hero text */}
          <div className="mb-10 text-center">
            <h1
              className="text-3xl font-bold text-black sm:text-4xl"
              style={{ fontFamily: '"Poppins", sans-serif' }}
            >
              Survey &amp; Angket
            </h1>
            <p className="mt-3 text-sm text-[#54595F]">
              Bantu kami meningkatkan layanan dengan mengisi survei singkat ini.
              Jawaban Anda sangat berarti bagi kami.
            </p>
          </div>

          {/* Survey card */}
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <form
              action="/api/survey"
              method="POST"
              className="space-y-8"
            >
              {questions.map((q, idx) => (
                <div key={q.id}>
                  <label className="block text-sm font-semibold text-black">
                    {idx + 1}. {q.label}
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  {q.type === "radio" && (
                    <div className="mt-3 space-y-2.5">
                      {q.options.map((opt) => (
                        <label
                          key={opt}
                          className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-[#54595F] transition hover:border-[#011B6A]/40 hover:bg-[#011B6A]/5"
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={opt}
                            required
                            className="accent-[#011B6A]"
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  )}

                  {q.type === "textarea" && (
                    <textarea
                      name={q.id}
                      rows={4}
                      placeholder="Tulis saran Anda di sini..."
                      className="mt-3 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-black outline-none transition focus:border-[#011B6A] focus:ring-1 focus:ring-[#011B6A]/20"
                    />
                  )}
                </div>
              ))}

              {/* Name & email */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-black">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Nama Anda"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-black outline-none transition focus:border-[#011B6A]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-black">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="email@contoh.com"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-black outline-none transition focus:border-[#011B6A]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-[10px] bg-[#011B6A] py-3 text-sm font-semibold text-white transition hover:bg-[#190069]"
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                Kirim Survei
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-xs text-[#54595F]">
            Jawaban Anda bersifat anonim dan hanya digunakan untuk peningkatan layanan RUHE.
          </p>
        </div>
      </main>

      <footer
        className="py-8 text-center text-sm text-white/50"
        style={{ backgroundColor: "#1A1A1A" }}
      >
        <p>Copyright &copy; 2025 RUHE &nbsp;|&nbsp; Powered by Ruhe</p>
      </footer>
    </div>
  );
}

