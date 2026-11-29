"use client";

import { Mail, PenTool, Presentation } from "lucide-react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui";
import { ContactItem } from "./ContactItem";

export function ContactInfo() {
  const t = useTranslations("contact.info");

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
    </Card>
  );
}
