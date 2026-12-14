import { Column, Heading, Schema, Text } from "@once-ui-system/core";
import type { ReactNode } from "react";
import { author, baseURL } from "@/resources";

type DimensionViewProps = {
  locale: string;
  title: string;
  description: string;
  path: `/${string}`;
  intro: ReactNode;
  children?: ReactNode;
};

export function DimensionView({
  locale,
  title,
  description,
  path,
  intro,
  children,
}: DimensionViewProps) {
  return (
    <Column maxWidth="m" gap="l" paddingTop="24">
      <Schema
        as="webPage"
        author={author(locale)}
        baseURL={`${baseURL}/${locale}`}
        title={title}
        description={description}
        path={path}
      />
      <Heading marginBottom="8" variant="heading-strong-xl" align="center">
        {title}
      </Heading>
      <Text variant="body-default-l" onBackground="neutral-weak">
        {intro}
      </Text>
      {children}
    </Column>
  );
}
