export function inputClass(hasError) {
  return (
    "w-full rounded-xl border px-3 py-2 outline-none transition focus:ring-2 " +
    (hasError
      ? "border-rose-300 ring-rose-200"
      : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200")
  );
}
