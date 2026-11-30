"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle2, Calendar, Shirt, Users } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  initialPackageId?: "reguler" | "exclusive";
  onClose: () => void;
}

const PACKAGES = [
  { id: "reguler" as const, name: "REGULER", priceIdr: 370000, priceFormatted: "IDR 370.000,00" },
  { id: "exclusive" as const, name: "EXCLUSIVE", priceIdr: 470000, priceFormatted: "IDR 470.000,00" },
];

const SHIRT_SIZES = ["S", "M", "L", "XL", "XXL"];

export default function BookingModal({
  isOpen,
  initialPackageId = "exclusive",
  onClose,
}: BookingModalProps) {
  const [selectedPkgId, setSelectedPkgId] = useState<"reguler" | "exclusive">(
    initialPackageId
  );
  const [tripDate, setTripDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [shirtSize, setShirtSize] = useState("L");
  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    bookingCode: string;
    totalFormatted: string;
    packageName: string;
  } | null>(null);

  useEffect(() => {
    setSelectedPkgId(initialPackageId);
  }, [initialPackageId]);

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  if (!isOpen) return null;

  const activePkg =
    PACKAGES.find((p) => p.id === selectedPkgId) || PACKAGES[1];

  const totalIdr = activePkg.priceIdr * quantity;
  const totalFormatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(totalIdr);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: activePkg.id,
          tripDate,
          shirtSize,
          quantity,
          fullName,
          email,
          whatsapp,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit booking.");
      }
      setConfirmation({
        bookingCode: data.bookingCode,
        totalFormatted: data.totalFormatted,
        packageName: activePkg.name,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setConfirmation(null);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Buy Ticket"
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-black"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmation ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h3 className="mt-3 font-display text-2xl font-bold text-[#011B6A]">
              Ticket Reserved
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Thank you, {fullName}. Your booking reference is below.
            </p>
            <div className="mt-5 rounded-xl bg-gray-50 p-4 text-left text-sm">
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Booking Code</span>
                <span className="font-mono font-bold text-[#011B6A]">
                  {confirmation.bookingCode}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Package</span>
                <span className="font-semibold">
                  {confirmation.packageName} ({quantity}x)
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">T-Shirt Size</span>
                <span className="font-semibold">{shirtSize}</span>
              </div>
              <div className="mt-2 flex justify-between border-t pt-2 font-bold text-[#011B6A]">
                <span>Total</span>
                <span>{confirmation.totalFormatted}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full rounded-[10px] bg-[#011B6A] py-3 text-sm font-semibold text-white hover:bg-[#190069]"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-display text-2xl font-bold text-[#011B6A]">
              Buy Ticket
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Choose your sobriety package and complete your details.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {PACKAGES.map((pkg) => {
                  const selected = pkg.id === selectedPkgId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`rounded-xl border p-3 text-left transition ${
                        selected
                          ? "border-[#011B6A] bg-[#011B6A] text-white"
                          : "border-gray-200 bg-gray-50 text-black hover:border-[#011B6A]"
                      }`}
                    >
                      <div className="text-xs font-bold">{pkg.name}</div>
                      <div className="mt-1 text-sm font-semibold">
                        {pkg.priceFormatted}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 flex items-center gap-1 text-xs font-medium text-gray-600">
                    <Calendar className="h-3.5 w-3.5" /> Trip Date
                  </label>
                  <input
                    type="date"
                    required
                    min={minDate || undefined}
                    value={tripDate}
                    onChange={(e) => setTripDate(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#011B6A]"
                  />
                </div>
                <div>
                  <label className="mb-1 flex items-center gap-1 text-xs font-medium text-gray-600">
                    <Shirt className="h-3.5 w-3.5" /> T-Shirt Size
                  </label>
                  <select
                    value={shirtSize}
                    onChange={(e) => setShirtSize(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#011B6A]"
                  >
                    {SHIRT_SIZES.map((sz) => (
                      <option key={sz} value={sz}>
                        {sz}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 flex items-center gap-1 text-xs font-medium text-gray-600">
                    <Users className="h-3.5 w-3.5" /> Qty
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    required
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#011B6A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#011B6A]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#011B6A]"
                />
              </div>

              <input
                type="tel"
                required
                placeholder="WhatsApp Number"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#011B6A]"
              />

              <textarea
                rows={2}
                placeholder="Notes (optional)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#011B6A]"
              />

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between border-t pt-4">
                <div>
                  <span className="block text-xs text-gray-500">Total</span>
                  <span className="font-display text-lg font-bold text-[#011B6A]">
                    {totalFormatted}
                  </span>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-[10px] bg-[#011B6A] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#190069] disabled:opacity-60"
                >
                  {submitting ? "Processing..." : "Confirm Booking"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
