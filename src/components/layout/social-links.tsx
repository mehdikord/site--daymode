import { store } from "@/lib/data";
import { cn } from "@/lib/utils";
import { BaleIcon, InstagramIcon, TelegramIcon, WhatsappIcon } from "../icons";

export const socials = [
  { key: "instagram", label: "اینستاگرام", handle: "@day_mode_gallery", href: store.socials.instagram, Icon: InstagramIcon },
  { key: "telegram", label: "تلگرام", handle: "@daymode", href: store.socials.telegram, Icon: TelegramIcon },
  { key: "bale", label: "بله", handle: "@daymode", href: store.socials.bale, Icon: BaleIcon },
  { key: "whatsapp", label: "واتس‌اپ", handle: "۰۹۲۱۶۵۳۶۱۷۴", href: store.socials.whatsapp, Icon: WhatsappIcon },
];

export function SocialLinks({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <ul className={cn("flex items-center gap-2.5", className)}>
      {socials.map(({ key, label, href, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={cn(
              "group grid place-items-center rounded-full border border-border transition-all duration-500 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground",
              size === "lg" ? "size-14" : "size-11",
            )}
          >
            <Icon className={size === "lg" ? "size-6" : "size-[18px]"} />
          </a>
        </li>
      ))}
    </ul>
  );
}
