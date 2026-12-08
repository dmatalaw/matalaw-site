import type { Locale } from '@/lib/i18n/config';
import { localePath } from '@/lib/i18n/paths';
import { getLocalePaths, getUi } from '@/lib/content';
import { locales } from '@/lib/i18n/config';
import { NavLinks } from '@/components/navigation/NavLinks';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Wordmark } from './Wordmark';

export function mainNav(locale: Locale) {
  const n = getUi(locale).nav;
  return [
    { href: localePath(locale, '/'), label: n.home },
    { href: localePath(locale, '/services'), label: n.services },
    { href: localePath(locale, '/solutions'), label: n.solutions },
    { href: localePath(locale, '/leadership'), label: n.leadership },
    { href: localePath(locale, '/engagement-models'), label: n.engagement },
    { href: localePath(locale, '/insights'), label: n.insights },
    { href: localePath(locale, '/about'), label: n.about },
    { href: localePath(locale, '/contact'), label: n.contact },
  ];
}

export function Header({ locale }: { locale: Locale }) {
  const ui = getUi(locale);
  const items = mainNav(locale);
  const homeHref = localePath(locale, '/');
  const paths = locales.flatMap((l) => getLocalePaths(l));
  const ctaHref = localePath(locale, '/contact');
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Wordmark href={homeHref} label={`MataLaw – ${ui.nav.home}`} />
        <NavLinks items={items.slice(1)} homeHref={homeHref} ariaLabel={ui.common.primaryNav} />
        <div className="site-header__actions">
          <LanguageSwitcher locale={locale} paths={paths} ariaLabel={ui.common.languageSwitch} />
          <ButtonLink href={ctaHref} size="sm" className="header-cta" cta="header-consult">
            {ui.common.ctaConsult}
          </ButtonLink>
          <MobileMenu
            locale={locale}
            items={items}
            homeHref={homeHref}
            paths={paths}
            ctaHref={ctaHref}
            labels={{
              open: ui.common.menuOpen,
              close: ui.common.menuClose,
              nav: ui.common.primaryNav,
              lang: ui.common.languageSwitch,
              cta: ui.common.ctaConsult,
            }}
          />
        </div>
      </div>
    </header>
  );
}
