"use client";

import { Link, useTransitionRouter } from "next-view-transitions";
import { usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";

interface SmartLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function SmartLink({
  href,
  children,
  className,
  ...props
}: SmartLinkProps) {
  const pathname = usePathname();
  const router = useTransitionRouter();
  const locale = useLocale();

  const isAnchorLink = href.startsWith("/#");
  const anchor = href.slice(1); // "/#menu" → "#menu"

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    const isOnHomePage = pathname === "/";

    if (isOnHomePage) {
      // Déjà sur la page principale → scroll direct
      document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth" });
    } else {
      // Sur une autre page → naviguer vers / puis scroller
      router.push(`/${locale}${anchor}`);
      // Le scroll est géré par un effet dans la page principale (voir étape 2)
    }
  };

  if (isAnchorLink) {
    return (
      <a
        href={href}
        onClick={handleAnchorClick}
        className={className}
        {...props}
      >
        {children}
      </a>
    );
  }

  // Lien vers une vraie page → transition View Transitions
  return (
    <Link href={href} className={className} {...props}>
      {children}
    </Link>
  );
}
