import { Column, Heading, Meta, Text } from "@once-ui-system/core";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DimensionView } from "@/components/dimensions/DimensionView";
import { baseURL } from "@/resources";
import type { PageProps } from "@/types";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations();

  return Meta.generate({
    title: t("lab.title"),
    description: t("lab.description"),
    path: "/lab",
    baseURL: `${baseURL}/${locale}`,
  });
}

export default async function Lab({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const items = t.raw("lab.items") as Array<{ title: string; body: string }>;

  return (
    <DimensionView
      locale={locale}
      title={t("lab.title")}
      description={t("lab.description")}
      path="/lab"
      intro={t("lab.intro")}
    >
      <Column fillWidth gap="l">
        {items.map((item) => (
          <Column key={item.title} gap="8">
            <Heading as="h2" variant="heading-strong-m">
              {item.title}
            </Heading>
            <Text variant="body-default-m" onBackground="neutral-weak">
              {item.body}
            </Text>
          </Column>
        ))}
      </Column>
    </DimensionView>
  );
}
