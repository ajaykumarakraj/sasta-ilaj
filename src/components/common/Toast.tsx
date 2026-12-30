import { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";

export default function Toast({ message }: { message: string }) {
  useEffect(() => {
    if (!message) return;
  }, [message]);

  if (!message) return null;

  return (
    <div role="status" className="fixed bottom-5 right-5 z-[70] flex max-w-[calc(100%-40px)] items-center gap-3 rounded-xl bg-slate-900 px-5 py-4 text-sm font-semibold text-white shadow-2xl">
      <CheckCircle2 size={19} className="shrink-0 text-teal-400" />
      {message}
    </div>
  );
}
