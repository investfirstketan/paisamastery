/** Colour "tones" used for icon tiles. Calculator files pick one with  color: "green"  etc. */
export const TONES = {
  green: "bg-emerald-100 text-emerald-600",
  blue: "bg-blue-100 text-blue-600",
  purple: "bg-purple-100 text-purple-600",
  red: "bg-rose-100 text-rose-600",
  cyan: "bg-cyan-100 text-cyan-600",
  orange: "bg-amber-100 text-amber-600",
  indigo: "bg-indigo-100 text-indigo-600",
  coral: "bg-orange-100 text-orange-600",
  pink: "bg-pink-100 text-pink-600",
  slate: "bg-slate-100 text-slate-500",
};
export const tone = (name) => TONES[name] || TONES.slate;
