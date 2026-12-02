"use client";

interface BrowserMockupProps {
  gradient: string;
  title: string;
  url: string;
}

export default function BrowserMockup({
  gradient,
  title,
  url,
}: BrowserMockupProps) {
  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 shadow-lg">
      {/* Browser chrome */}
      <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-amber-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white rounded-md px-3 py-1 text-xs text-slate-400 font-mono truncate border border-slate-200">
          {url}
        </div>
      </div>

      {/* Content area */}
      <div
        className={`relative bg-gradient-to-br ${gradient} aspect-[16/10] flex items-center justify-center p-8`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:32px_32px]" />

        <div className="relative text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm mx-auto flex items-center justify-center">
            <span className="text-2xl font-bold text-white">
              {title.charAt(0)}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <div className="flex gap-2 justify-center">
            <div className="h-2 w-20 rounded-full bg-white/30" />
            <div className="h-2 w-14 rounded-full bg-white/20" />
            <div className="h-2 w-16 rounded-full bg-white/25" />
          </div>
          <div className="pt-2 flex gap-2 justify-center">
            <div className="h-8 w-24 rounded-lg bg-white/20" />
            <div className="h-8 w-24 rounded-lg bg-white/15" />
          </div>
        </div>
      </div>
    </div>
  );
}
