'use client'

import Link from 'next/link'
import { UserRound } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { LanguageToggle } from '@/components/ui/language-toggle'
import { useTranslations } from '@/lib/use-translations'
import { ModeSwitcher } from './mode-switcher'
import { SmartBar } from './smart-bar'

/**
 * The homepage's header, the hogwarts pattern: a lone hamburger over the green
 * hero that unfolds the bar in place — Home and the page links, then the
 * language, theme and sign-in icons. No logo: the hero's headline is the brand.
 * Other marketing pages keep SiteHeader.
 */
export function HomeHeader() {
  const { t, locale } = useTranslations()
  const ar = locale === 'ar'
  const links = [
    { label: t.common.home, href: `/${locale}` },
    { label: t.common.about, href: `/${locale}/about` },
    { label: t.common.services, href: `/${locale}/design` },
    { label: t.common.pricing, href: `/${locale}/pricing` },
    { label: t.common.blog, href: `/${locale}/blog` },
  ]

  return (
    <SmartBar
      dir={ar ? 'rtl' : 'ltr'}
      links={links}
      labels={{
        open: ar ? 'افتح القائمة' : 'Open menu',
        close: ar ? 'أغلق القائمة' : 'Close menu',
        nav: ar ? 'التنقل الرئيسي' : 'Main navigation',
      }}
    >
      <LanguageToggle />
      <ModeSwitcher />
      <Separator orientation="vertical" className="mx-1" />
      <Link
        href={`/${locale}/login`}
        aria-label={t.common.login}
        className="flex items-center justify-center rounded-md transition-colors hover:bg-accent hover:text-foreground"
      >
        <UserRound />
      </Link>
    </SmartBar>
  )
}
