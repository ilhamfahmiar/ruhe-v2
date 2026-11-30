import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Ticket Exclusive – RUHE Journey",
  description:
    "Paket EXCLUSIVE RUHE: T-Shirt, Snacks & Drinks, Ticket Trip. Nikmati ketenangan malam dalam perjalanan berkendara bersama RUHE.",
};

const features = [
  "T-Shirt eksklusif RUHE",
  "Snacks and Drinks premium",
  "Ticket Trip resmi",
  "Spot foto terbaik di malam hari",
  "Pemandu perjalanan profesional",
  "Dokumentasi perjalanan",
];

export default function TicketExclusivePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white px-5 py-4">
        <div className="mx-auto flex max-w-[1140px] items-center justify-between">
          <Link href="/" className="flex items-center">
            <img
              src="/images/logo-border.png"
              alt="RUHE"
              className="h-10 w-auto object-contain"
            />
          </Link>
          <Link
            href="/#Services"
            className="text-sm font-medium text-[#011B6A] hover:underline"
          >
            ← Kembali ke Services
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          className="relative flex min-h-[50vh] items-center bg-cover bg-center"
          style={{ backgroundImage: "url('/images/BG.png')" }}
        >
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(0,0,0,0.75)" }}
          />
          <div className="relative z-10 mx-auto max-w-[1140px] px-5 py-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              Most Popular
            </span>
            <h1
              className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl"
              style={{ fontFamily: '"Poppins", sans-serif' }}
            >
              EXCLUSIVE Package
            </h1>
            <p className="mt-4 text-lg text-white/80">
              Nikmati ketenangan malam dalam perjalanan berkendara yang tak terlupakan
            </p>
            <p
              className="mt-6 text-5xl font-bold text-white"
              style={{ fontFamily: '"Poppins", sans-serif' }}
            >
              IDR 470.000,00
            </p>
            <p className="mt-1 text-sm text-white/60">per orang</p>
          </div>
        </section>

        {/* Features */}
        <section className="py-20">
          <div className="mx-auto max-w-[1140px] px-5">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              {/* What's included */}
              <div>
                <h2
                  className="text-2xl font-bold text-black"
                  style={{ fontFamily: '"Poppins", sans-serif' }}
                >
                  Yang Kamu Dapatkan
                </h2>
                <p className="mt-2 text-sm text-[#54595F]">
                  Semua yang kamu butuhkan untuk perjalanan malam yang sempurna
                </p>
                <ul className="mt-8 space-y-4">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-4">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-sm text-[#54595F]">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Booking CTA */}
              <div className="rounded-2xl border border-gray-100 bg-[#F9F9F9] p-8 shadow-sm">
                <h3
                  className="text-xl font-bold text-black"
                  style={{ fontFamily: '"Poppins", sans-serif' }}
                >
                  Pesan Sekarang
                </h3>
                <p className="mt-2 text-sm text-[#54595F]">
                  Jangan lewatkan pengalaman perjalanan malam yang damai dan berkesan bersama RUHE.
                </p>
                <div className="my-6 border-t border-gray-200" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#54595F]">Harga per orang</span>
                  <span className="font-bold text-black">IDR 470.000</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-[#54595F]">Paket</span>
                  <span className="font-semibold text-[#011B6A]">EXCLUSIVE</span>
                </div>
                <div className="my-4 border-t border-gray-200" />
                <Link
                  href="/#Services"
                  className="mt-4 block w-full rounded-[10px] bg-[#011B6A] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#190069]"
                  style={{ fontFamily: '"Poppins", sans-serif' }}
                >
                  Beli Tiket Sekarang
                </Link>
                <p className="mt-3 text-center text-xs text-[#54595F]">
                  Hubungi kami via{" "}
                  <a
                    href="https://www.instagram.com/ruhe.officials/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#011B6A] hover:underline"
                  >
                    @ruhe.officials
                  </a>{" "}
                  untuk info lebih lanjut
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery preview */}
        <section className="bg-[#F9F9F9] py-20">
          <div className="mx-auto max-w-[1140px] px-5">
            <h2
              className="mb-8 text-center text-2xl font-bold text-black"
              style={{ fontFamily: '"Poppins", sans-serif' }}
            >
              Galeri Perjalanan
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {[
                "/images/IMG_1253.jpg",
                "/images/IMG_1275.jpg",
                "/images/DSC02534.jpg",
                "/images/IMG_1285.jpg",
                "/images/IMG_1332.jpg",
              ].map((src, i) => (
                <div
                  key={i}
                  className="aspect-square overflow-hidden rounded-xl"
                >
                  <img
                    src={src}
                    alt={`Journey ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="py-8 text-center text-sm text-white/50"
        style={{ backgroundColor: "#1A1A1A" }}
      >
        <p>Copyright &copy; 2025 RUHE &nbsp;|&nbsp; Powered by Ruhe</p>
      </footer>
    </div>
  );
}

