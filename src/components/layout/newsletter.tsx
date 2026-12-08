"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export function Newsletter() {
  const [v, setV] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!/^(\+98|0)?9\d{9}$|^\S+@\S+\.\S+$/.test(v.trim())) {
          toast.error("لطفاً شماره موبایل یا ایمیل معتبر وارد کنید");
          return;
        }
        toast.success("عضویت شما ثبت شد", { description: "کد تخفیف ۱۰٪ اولین خرید برایتان ارسال می‌شود." });
        setV("");
      }}
      className="group relative flex items-center gap-2 rounded-full border border-border bg-white/[0.03] p-2 transition focus-within:border-primary"
    >
      <label htmlFor="nl" className="sr-only">
        ایمیل یا شماره موبایل
      </label>
      <input
        id="nl"
        value={v}
        onChange={(e) => setV(e.target.value)}
        placeholder="ایمیل یا شماره موبایل"
        className="h-12 flex-1 bg-transparent ps-5 text-base outline-none placeholder:text-muted-foreground/60"
      />
      <button className="flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:bg-ember">
        عضویت
        <ArrowLeft className="size-4 transition-transform group-focus-within:-translate-x-1" />
      </button>
      <span className="absolute -bottom-7 start-6 text-xs text-muted-foreground">۱۰٪ تخفیف اولین خرید برای اعضای باشگاه</span>
    </form>
  );
}
