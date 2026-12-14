import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";
import "@/resources/custom.css";

import { Background, Column, Flex, Meta, Particle, RevealFx } from "@once-ui-system/core";
import classNames from "classnames";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
// import type { PropsWithChildren } from "react";
import { Footer, Header, Providers, RouteGuard } from "@/components";
import { routing } from "@/i18n/routing";
import { baseURL, dataStyle, effects, fonts, person, renderContent, style } from "@/resources";
import type { PageProps } from "@/types";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations();
  const { home } = renderContent(t);

  return Meta.generate({ ...home, baseURL: `${baseURL}/${locale}` });
}

// type RootLayoutProps = PageProps & PropsWithChildren;

export default async function RootLayout({
  params,
  children,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <Flex
        suppressHydrationWarning
        as="html"
        lang={person.locale ?? "en"}
        fillWidth
        className={classNames(
          fonts.heading.variable,
          fonts.body.variable,
          fonts.label.variable,
          fonts.code.variable,
        )}
      >
        <head>
          <script
            id="theme-init"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted script
            dangerouslySetInnerHTML={{
              __html: `
                (function() {
                  try {
                  const root = document.documentElement;
                  const defaultTheme = 'system';

                  // Set defaults from config
                  const config = ${JSON.stringify({
                    brand: style.brand,
                    accent: style.accent,
                    neutral: style.neutral,
                    solid: style.solid,
                    "solid-style": style.solidStyle,
                    border: style.border,
                    surface: style.surface,
                    transition: style.transition,
                    scaling: style.scaling,
                    "viz-style": dataStyle.variant,
                  })};

                  // Apply default values
                  Object.entries(config).forEach(([key, value]) => {
                    root.setAttribute('data-' + key, value);
                  });

                  // Resolve theme
                  const resolveTheme = (themeValue) => {
                    if (!themeValue || themeValue === 'system') {
                    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                    }
                    return themeValue;
                  };

                  // Apply saved theme
                  const savedTheme = localStorage.getItem('data-theme');
                  const resolvedTheme = resolveTheme(savedTheme);
                  root.setAttribute('data-theme', resolvedTheme);

                  // Apply any saved style overrides
                  const styleKeys = Object.keys(config);
                  styleKeys.forEach(key => {
                    const value = localStorage.getItem('data-' + key);
                    if (value) {
                    root.setAttribute('data-' + key, value);
                    }
                  });
                  } catch (e) {
                  console.error('Failed to initialize theme:', e);
                  document.documentElement.setAttribute('data-theme', 'dark');
                  }
                })();
              `,
            }}
          />
        </head>

        <Providers>
          <Column
            as="body"
            fillWidth
            margin="0"
            minHeight="100vh"
            background="page"
            horizontal="center"
            s={{ style: { paddingTop: "32px" } }}
          >
            <a className="skip-link" href="#content">
              {locale.startsWith("fr") ? "Aller au contenu" : "Skip to content"}
            </a>
            <RevealFx fill position="absolute" top="0">
              <Background {...effects} />
              <Particle fill interactive position="absolute" />
            </RevealFx>

            <Flex fillWidth minHeight="16" s={{ hide: true }} />
            <Header />

            <Flex id="content" fillWidth padding="l" horizontal="center" flex={1}>
              <RouteGuard>{children}</RouteGuard>
            </Flex>

            <Footer />
          </Column>
        </Providers>
      </Flex>
    </NextIntlClientProvider>
  );
}
