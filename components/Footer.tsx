import Link from "next/link";
import { Container } from "@/components/Container";
import { Editable } from "@/components/Editable";
import { LogoMark } from "@/components/Logo";
import { nav, site, socialLinks } from "@/data/site";
import { getContent } from "@/lib/content";
import { faDigits } from "@/lib/format";

export function Footer() {
  const { categories } = getContent();
  const year = new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date());

  return (
    <footer className="mt-auto bg-navy text-ivory">
      <Container className="grid gap-12 py-14 md:grid-cols-12 md:pb-28 lg:pb-14">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center border border-white/15 text-ivory">
              <LogoMark className="h-7 w-7" />
            </span>
            <div>
              <p className="text-xl font-semibold">{site.name}</p>
              <p className="font-display text-xs tracking-[0.28em] text-bronze-light">{site.latinName}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-ivory/75">
            {site.legalName}؛ تأمین و پخش روغن‌های صنعتی. {site.tagline}.
          </p>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-sm font-medium text-bronze-light">نقشه سایت</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ivory/80 hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cart" className="text-ivory/80 hover:text-ivory">
                سبد خرید
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-sm font-medium text-bronze-light">گروه‌های محصول</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.slice(0, 6).map((item) => (
              <li key={item.slug}>
                <Link href={`/products?category=${item.slug}`} className="text-ivory/80 hover:text-ivory">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-sm font-medium text-bronze-light">تماس</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-ivory/80">
            <li>
              تلفن:{" "}
              {site.phones.length > 0 ? (
                site.phones.map((phone, index) => (
                  <span key={phone}>
                    {index > 0 ? " · " : null}
                    <a href={`tel:${phone}`} className="text-ivory hover:text-bronze-light">
                      {faDigits(phone)}
                    </a>
                  </span>
                ))
              ) : (
                <Editable value="" />
              )}
            </li>
            <li>
              ایمیل:{" "}
              {site.email ? (
                <a href={`mailto:${site.email}`} className="text-ivory hover:text-bronze-light">
                  {site.email}
                </a>
              ) : (
                <Editable value={site.email} />
              )}
            </li>
            <li>
              نشانی: <Editable value={site.address} />
            </li>
            <li>
              ساعات کاری: <Editable value={site.hours} />
            </li>
          </ul>
          <h2 className="mt-6 text-sm font-medium text-bronze-light">شبکه‌ها</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {socialLinks.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <a href={item.href} className="text-ivory/80 hover:text-ivory">
                    {item.label}
                  </a>
                ) : (
                  <span className="text-ivory/80">
                    {item.label}: <Editable value="" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between md:pb-24 lg:pb-5">
          <p>
            {year} {site.legalName}. تمام حقوق محفوظ است.
          </p>
          <Link href="/contact?topic=purchase" className="text-bronze-light hover:text-ivory">
            استعلام قیمت
          </Link>
        </Container>
      </div>
    </footer>
  );
}
