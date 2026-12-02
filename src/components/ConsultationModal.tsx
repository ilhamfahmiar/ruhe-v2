"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  initialJourney?: "reguler" | "exclusive";
  onClose: () => void;
}

export default function ConsultationModal({
  isOpen,
  initialJourney = "exclusive",
  onClose,
}: ConsultationModalProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [preferredJourney, setPreferredJourney] = useState<
    "reguler" | "exclusive"
  >(initialJourney);
  const [travelDate, setTravelDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [preferences, setPreferences] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  useEffect(() => {
    setPreferredJourney(initialJourney);
  }, [initialJourney]);

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const isEmail = contact.includes("@");
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: preferredJourney,
          tripDate: travelDate,
          shirtSize: "L",
          quantity: travelers,
          fullName: name,
          email: isEmail ? contact : "concierge@ruhe.com",
          whatsapp: contact,
          notes: preferences,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit consultation.");
      }
      setBookingCode(data.bookingCode || "RUHE-CONCIERGE");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setBookingCode(null);
    setError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Plan Your Journey Consultation"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ruhe-ink/80 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[6px] border border-ruhe-charcoal/15 bg-ruhe-ivory p-6 text-ruhe-charcoal md:p-10">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close Consultation"
          className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-[20px] border border-ruhe-charcoal/15 text-ruhe-charcoal transition hover:bg-ruhe-charcoal hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {bookingCode ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-ruhe-bronze" />
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-ruhe-muted">
              Consultation Received
            </p>
            <h3 className="mt-2 font-display text-3xl font-medium text-ruhe-charcoal">
              We look forward to welcoming you.
            </h3>
            <p className="mt-3 text-sm text-ruhe-charcoal/75">
              Reference Code:{" "}
              <span className="font-semibold text-ruhe-charcoal">
                {bookingCode}
              </span>
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-8 inline-flex h-12 items-center justify-center rounded-[20px] bg-ruhe-charcoal px-8 text-xs font-medium uppercase tracking-[0.16em] text-ruhe-ivory transition hover:bg-ruhe-bronze"
            >
              Return to Ruhe
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ruhe-bronze">
              Private Consultation
            </p>
            <h3 className="mt-2 font-display text-3xl font-medium text-ruhe-charcoal md:text-4xl">
              Plan your journey
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ruhe-charcoal/75">
              Share your preferences below and our hospitality team will tailor
              the experience for you.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ruhe-charcoal/80">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="h-12 w-full rounded-[4px] border border-ruhe-charcoal/20 bg-white px-4 text-sm text-ruhe-charcoal outline-none transition focus:border-ruhe-charcoal"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ruhe-charcoal/80">
                  Contact (WhatsApp or Email) *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+62 8xx or you@domain.com"
                  className="h-12 w-full rounded-[4px] border border-ruhe-charcoal/20 bg-white px-4 text-sm text-ruhe-charcoal outline-none transition focus:border-ruhe-charcoal"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ruhe-charcoal/80">
                    Preferred Journey *
                  </label>
                  <select
                    value={preferredJourney}
                    onChange={(e) =>
                      setPreferredJourney(
                        e.target.value as "reguler" | "exclusive"
                      )
                    }
                    className="h-12 w-full rounded-[4px] border border-ruhe-charcoal/20 bg-white px-3 text-sm text-ruhe-charcoal outline-none focus:border-ruhe-charcoal"
                  >
                    <option value="reguler">
                      Regular Experience (IDR 370.000)
                    </option>
                    <option value="exclusive">
                      Exclusive Experience (IDR 470.000)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ruhe-charcoal/80">
                    Estimated Travel Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={minDate}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="h-12 w-full rounded-[4px] border border-ruhe-charcoal/20 bg-white px-3 text-sm text-ruhe-charcoal outline-none focus:border-ruhe-charcoal"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ruhe-charcoal/80">
                  Number of Travelers *
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  required
                  value={travelers}
                  onChange={(e) =>
                    setTravelers(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="h-12 w-full rounded-[4px] border border-ruhe-charcoal/20 bg-white px-4 text-sm text-ruhe-charcoal outline-none focus:border-ruhe-charcoal"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-ruhe-charcoal/80">
                  Additional Preferences
                </label>
                <textarea
                  rows={3}
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  placeholder="Dietary notes, preferred pace, or special requests..."
                  className="w-full rounded-[4px] border border-ruhe-charcoal/20 bg-white p-4 text-sm text-ruhe-charcoal outline-none transition focus:border-ruhe-charcoal"
                />
              </div>

              {error && (
                <p className="rounded-[4px] border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex h-[52px] w-full items-center justify-center rounded-[20px] bg-ruhe-charcoal text-xs font-semibold uppercase tracking-[0.18em] text-ruhe-ivory transition hover:bg-ruhe-bronze disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Consultation"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

