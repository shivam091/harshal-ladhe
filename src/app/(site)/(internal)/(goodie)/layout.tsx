"use client";

import type { JSX, ReactNode } from "react";
import { usePathname, notFound } from "next/navigation";
import CoverImage from "@/components/CoverImage";
import ShareBar from "@/components/ShareBar";
import HitCounter from "@/components/HitCounter";
import LikeButton from "@/components/LikeButton";
import { siteConfig } from "@/config/site";
import { PageTitle } from "@/components/PageHeading/PageHeading.styles";
import { ContentHeader, ContentExcerpt } from "@/components/ContentLayout/ContentLayout.styles";
import { goodies } from "@/data/goodies";

/*
  Registry-driven chrome so each goodie's page holds only the tool itself; the goodie is found by
  pathname because a static per-folder page can't pass params to its layout. The <h1> is rendered
  here from the registry's correctly-capitalized name, which is why PageHeading's
  SELF_TITLED_SEGMENTS skips /goodie/.
*/
export default function GoodieLayout({ children }: { children: ReactNode }): JSX.Element {
  const pathname = usePathname();
  const goodie = goodies.find((g) => g.href === pathname.replace(/\/$/, ""));

  if (!goodie) notFound();

  return (
    <>
      <PageTitle id="page-title">{goodie.name}</PageTitle>
      {goodie.excerpt && (
        <ContentHeader>
          <ContentExcerpt>{goodie.excerpt}</ContentExcerpt>
        </ContentHeader>
      )}
      {goodie.image && <CoverImage image={goodie.image} />}
      {children}
      <ShareBar title={goodie.name} contentLabel="goodie" />
      {siteConfig.hitCounter && <HitCounter />}
      <LikeButton floating />
    </>
  );
}

GoodieLayout.displayName = "GoodieLayout";
