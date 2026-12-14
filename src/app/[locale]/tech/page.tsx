import { Meta, SmartLink, Text } from "@once-ui-system/core";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DimensionView } from "@/components/dimensions/DimensionView";
import { Projects } from "@/components/work/Projects";
import { baseURL } from "@/resources";
import type { PageProps } from "@/types";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations();

  return Meta.generate({
    title: t("tech.title"),
    description: t("tech.description"),
    path: "/tech",
    baseURL: `${baseURL}/${locale}`,
  });
}

export default async function Tech({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <DimensionView
      locale={locale}
      title={t("tech.title")}
      description={t("tech.description")}
      path="/tech"
      intro={t("tech.intro")}
    >
      <Text variant="body-default-m">
        <SmartLink href={`/${locale}/blog`}>{t("tech.notes")}</SmartLink>
      </Text>
      <Projects locale={locale} />
    </DimensionView>
  );
}
