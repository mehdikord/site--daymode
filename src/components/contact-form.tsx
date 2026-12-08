"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const subjects = ["مشاوره خرید و سایز", "پیگیری سفارش", "مرجوعی و تعویض", "همکاری", "انتقادات و پیشنهادات"];

export function ContactForm() {
  const [subject, setSubject] = useState(subjects[0]);
  const [sending, setSending] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSending(true);
        setTimeout(() => {
          setSending(false);
          (e.target as HTMLFormElement).reset();
          toast.success("پیام شما ارسال شد", { description: "همکاران ما به‌زودی با شما تماس می‌گیرند." });
        }, 900);
      }}
      className="rounded-[32px] border border-border bg-card/60 p-6 md:p-10"
    >
      <h2 className="text-3xl font-black">برایمان بنویس</h2>
      <p className="mt-2 text-sm text-muted-foreground">پاسخ‌گویی در کمتر از ۲۴ ساعت کاری</p>

      <fieldset className="mt-8">
        <legend className="mb-3 text-sm">موضوع پیام</legend>
        <div className="flex flex-wrap gap-2">
          {subjects.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => setSubject(s)}
              aria-pressed={subject === s}
              className={cn(
                "rounded-full border px-4 py-2 text-xs transition",
                subject === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-white/40",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Input label="نام شما" name="name" required autoComplete="name" />
        <Input label="شماره تماس" name="phone" required inputMode="tel" autoComplete="tel" />
      </div>
      <label className="mt-4 block">
        <span className="mb-2 block text-sm">متن پیام</span>
        <textarea
          required
          rows={5}
          className="w-full resize-none rounded-2xl border border-border bg-white/[0.02] px-4 py-3.5 outline-none transition focus:border-primary"
        />
      </label>
      <button
        disabled={sending}
        className="group mt-6 flex h-14 w-full items-center justify-center gap-3 rounded-full bg-primary font-bold transition hover:bg-ember disabled:opacity-60"
      >
        {sending ? "در حال ارسال…" : "ارسال پیام"}
        <Send className="size-4 -scale-x-100 transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1" />
      </button>
    </form>
  );
}

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm">{label}</span>
      <input
        {...props}
        className="h-13 w-full rounded-2xl border border-border bg-white/[0.02] px-4 outline-none transition focus:border-primary"
      />
    </label>
  );
}
