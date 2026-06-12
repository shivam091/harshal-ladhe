import type { JSX } from "react";
import { socialLinks } from "@/data/navigation";
import { Icon } from "@/components/Icon";
import { analyticsAttributes } from "@/icons/icons";
import { List, SocialLink } from "@/components/SocialLinks/SocialLinks.styles";

// Skips the feed entry since it's a subscription, not a profile, and tags each link so outbound clicks are measurable.
export default function SocialLinks(): JSX.Element {
  return (
    <>
      <List>
        {socialLinks.filter(link => link.href && link.type !== "atom").map((link) => {
          const { label, href, icon, external, analytics } = link;
          return (
            <li key={href}>
              <SocialLink
                href={href}
                aria-label={external ? `${label} (opens in new tab)` : label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...analyticsAttributes(analytics)}
              >
                <Icon name={icon} size={15} aria-hidden="true" focusable={false} />
                {label}
              </SocialLink>
            </li>
          );
        })}
      </List>
    </>
  );
}

SocialLinks.displayName = "SocialLinks";
