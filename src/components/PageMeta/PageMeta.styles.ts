import { styled } from "@linaria/react";
import { dotSeparatorCss } from "@/components/common.styles";
import { BREAKPOINTS } from "@/constants/breakpoints";

// Reflows from one line to two columns to one as width shrinks so items never wrap mid-value.
export const PageMetaPrimary = styled.div`
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: max-content;
  justify-content: start;
  align-items: center;
  row-gap: 0.5rem;
  margin-block-end: 1.5rem;
  font-size: 0.875rem;
  color: var(--color-fg-muted);

  ${dotSeparatorCss}

  // Dividers only make sense in the single-line desktop layout above — items
  // reflow onto multiple rows below this point, so a trailing dot would end
  // up with no adjacent item to separate.
  @media ${BREAKPOINTS.tabletAndSmaller} {
    display: grid;
    grid-auto-flow: initial;
    grid-template-columns: repeat(2, 1fr);

    > *:nth-child(even) {
      justify-self: end;
    }

    > *:not(:last-child)::after {
      display: none;
    }
  }

  @media ${BREAKPOINTS.smMobileAndSmaller} {
    grid-template-columns: 1fr;

    > *,
    > *:nth-child(even) {
      justify-self: start;
    }
  }
`;

// 1em icons scale with the meta text instead of needing per-size overrides.
export const PageMetaItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  flex-wrap: wrap;
  font-size: 0.875rem;
  color: var(--color-fg-muted);

  svg {
    inline-size: 1em;
    block-size: 1em;
  }
`;

/*
  Separate from the item because `role="list"` may only own `listitem` (or `group`)
  children, so the leading icon and hidden label must sit outside it.
*/
export const PageMetaItemBadges = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  flex-wrap: wrap;
`;

/*
  Stacks each group on its own row, and turns each row into an icon column beside a badge column so wrapped
  badges line up under the first badge instead of sliding back under the icon.
*/
export const PageMetaSecondary = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 0.5rem;
  margin-block: clamp(1.5rem, 2vw, 2rem);

  > ${PageMetaItem} {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: start;
  }

  /*
    Centres the icon on the first row of badges: a badge is its font size × 1.25 line height plus 0.5rem padding
    and 0.125rem border (see Badge.styles.ts), and the icon is 1em.
  */
  > ${PageMetaItem} > svg {
    margin-block-start: calc((clamp(0.6875rem, 1.2vw, 0.75rem) * 1.25 + 0.625rem - 1em) / 2);
  }
`;
