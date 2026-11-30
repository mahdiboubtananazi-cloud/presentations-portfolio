"use client";

import { Mail, PenTool, Presentation } from "lucide-react";
import { useTranslations } from "next-intl";
import { Card, buttonVariants } from "@/components/ui";
import { contactChannels } from "@/content/contact-channels";
import { ContactItem } from "./ContactItem";

export function ContactInfo() {
  const t = useTranslations("contact.info");
  const tChannels = useTranslations("contact.channels");

  return (
    <Card className="h-full">
      <h3 className="text-2xl font-bold mb-6 text-white">{t("title")}</h3>
      <div className="space-y-8">
        <ContactItem
          icon={<Mail className="w-5 h-5 text-white" />}
          label={t("general.label")}
        >
          <p className="text-white/80">{t("general.description")}</p>
        </ContactItem>

        <ContactItem
          icon={<PenTool className="w-5 h-5 text-white" />}
          label={t("custom.label")}
        >
          <p className="text-white/80">{t("custom.description")}</p>
        </ContactItem>

        <ContactItem
          icon={<Presentation className="w-5 h-5 text-white" />}
          label={t("ready.label")}
        >
          <p className="text-white/80">{t("ready.description")}</p>
        </ContactItem>
      </div>

      {contactChannels.length > 0 && (
        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="text-sm uppercase tracking-widest text-white/70 mb-4">
            {tChannels("title")}
          </div>
          <div className="flex flex-wrap gap-3">
            {contactChannels.map((channel) => (
              <a
                key={channel.url}
                href={channel.url}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                {channel.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
