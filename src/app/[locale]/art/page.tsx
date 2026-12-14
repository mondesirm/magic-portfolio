import { Meta } from "@once-ui-system/core";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DimensionView } from "@/components/dimensions/DimensionView";
import { baseURL } from "@/resources";
import type { PageProps } from "@/types";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations();

  return Meta.generate({
    title: t("art.title"),
    description: t("art.description"),
    path: "/art",
    baseURL: `${baseURL}/${locale}`,
  });
}

export default async function Art({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <DimensionView
      locale={locale}
      title={t("art.title")}
      description={t("art.description")}
      path="/art"
      intro={t("art.intro")}
    />
  );
}
