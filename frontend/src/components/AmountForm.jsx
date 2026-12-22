import { useState } from "react";
import { Check, IndianRupee, Loader2, Pencil } from "lucide-react";
import api from "../api/axios";

function AmountForm({ booking, onSaved }) {
  const [editing, setEditing] = useState(!booking.finalAmount);
  const [value, setValue] = useState(booking.finalAmount || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const save = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await api.patch(`/bookings/${booking._id}/amount`, {
        amount: Number(value),
      });
      setEditing(false);
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the amount");
    } finally {
      setSaving(false);
    }
  };

  if (!editing) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 ring-1 ring-inset ring-indigo-200">
        Final amount ₹{booking.finalAmount}
        <button
          type="button"
          onClick={() => setEditing(true)}
          aria-label="Edit amount"
          className="hover:text-indigo-900"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
      </span>
    );
  }

  return (
    <form onSubmit={save} className="flex flex-wrap items-center gap-2">
      <span className="relative">
        <IndianRupee className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="number"
          min="1"
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Final amount"
          className="w-36 rounded-xl border border-slate-300 bg-white py-2 pl-8 pr-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        />
      </span>
      <button disabled={saving} className="btn-primary gap-1.5 !py-2">
        {saving ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Check className="h-4 w-4" />
        )}
        Set amount
      </button>
      {error && (
        <span className="text-xs font-medium text-red-600">{error}</span>
      )}
    </form>
  );
}

export default AmountForm;
