import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("legalNotice.metadata");

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default function MentionsLegalesPage() {
  const t = useTranslations("legalNotice");

  return (
    <main className="min-h-screen bg-[var(--brand-surface)] text-[var(--brand-text)]">
      <section className="mx-auto max-w-3xl px-6 py-30 sm:px-8 lg:px-10">
        {/* Header */}
        <header className="mb-14 border-b border-[var(--brand-border)] pb-8">
          <span className="mb-4 inline-flex rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface-alt)] px-4 py-1 text-sm text-[var(--brand-text-muted)]">
            {t("badge")}
          </span>

          <h1
            className="text-4xl leading-tight sm:text-5xl"
            style={{
              fontFamily: "var(--brand-font-heading)",
            }}
          >
            {t("title")}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--brand-text-muted)]">
            {t("intro")}
          </p>
        </header>

        <div className="space-y-10">
          {/* Éditeur */}
          <section className="rounded-[var(--brand-radius-card)] border border-[var(--brand-border)] bg-[var(--brand-surface-alt)]/40 p-7">
            <h2
              className="mb-5 text-2xl"
              style={{
                fontFamily: "var(--brand-font-heading)",
              }}
            >
              {t("publisher.title")}
            </h2>

            <div className="space-y-3 text-sm leading-7 text-[var(--brand-text-muted)] sm:text-base">
              <p>
                {t.rich("publisher.description", {
                  site: () => (
                    <span className="text-[var(--brand-text)]">
                      indian-gourmet.nc
                    </span>
                  ),
                })}
              </p>

              <ul className="space-y-2">
                <li>{t("publisher.items.company")}</li>

                <li>
                  {t("publisher.items.director")}{" "}
                  <span className="text-[var(--brand-text)]">
                    Matthew ORBECK
                  </span>
                </li>

                <li>
                  {t("publisher.items.capital")}{" "}
                  <span className="text-[var(--brand-text)]">100.000 XPF</span>
                </li>

                <li>
                  {t("publisher.items.ridet")}{" "}
                  <span className="text-[var(--brand-text)]">000000</span>
                </li>

                <li>
                  {t("publisher.items.email")}{" "}
                  <a
                    href="mailto:digionlync@gmail.com"
                    className="transition-colors hover:text-[var(--brand-primary)]"
                  >
                    digionlync@gmail.com
                  </a>
                </li>

                <li>{t("publisher.items.location")}</li>
              </ul>
            </div>
          </section>

          {/* Hébergement */}
          <section className="rounded-[var(--brand-radius-card)] border border-[var(--brand-border)] bg-[var(--brand-surface-alt)]/40 p-7">
            <h2
              className="mb-5 text-2xl"
              style={{
                fontFamily: "var(--brand-font-heading)",
              }}
            >
              {t("hosting.title")}
            </h2>

            <div className="space-y-3 text-sm leading-7 text-[var(--brand-text-muted)] sm:text-base">
              <p>
                {t.rich("hosting.description", {
                  host: () => (
                    <span className="text-[var(--brand-text)]">
                      Vercel Inc.
                    </span>
                  ),
                })}
              </p>

              <p>
                340 S Lemon Ave #4133
                <br />
                Walnut, CA 91789
                <br />
                {t("hosting.country")}
              </p>

              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex text-[var(--brand-text-accent)] transition-colors hover:text-[var(--brand-primary)]"
              >
                vercel.com
              </a>
            </div>
          </section>

          {/* Données personnelles */}
          <section className="rounded-[var(--brand-radius-card)] border border-[var(--brand-border)] bg-[var(--brand-surface-alt)]/40 p-7">
            <h2
              className="mb-5 text-2xl"
              style={{
                fontFamily: "var(--brand-font-heading)",
              }}
            >
              {t("data.title")}
            </h2>

            <div className="space-y-4 text-sm leading-7 text-[var(--brand-text-muted)] sm:text-base">
              <p>{t("data.description1")}</p>

              <p>{t("data.description2")}</p>

              <p>{t("data.description3")}</p>

              <a
                href="mailto:digionlync@gmail.com"
                className="inline-flex rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-5 py-2 text-sm text-[var(--brand-text)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
              >
                digionlync@gmail.com
              </a>
            </div>
          </section>

          {/* Propriété intellectuelle */}
          <section className="rounded-[var(--brand-radius-card)] border border-[var(--brand-border)] bg-[var(--brand-surface-alt)]/40 p-7">
            <h2
              className="mb-5 text-2xl"
              style={{
                fontFamily: "var(--brand-font-heading)",
              }}
            >
              {t("intellectual.title")}
            </h2>

            <p className="text-sm leading-7 text-[var(--brand-text-muted)] sm:text-base">
              {t("intellectual.description")}
            </p>
          </section>

          {/* Footer */}
          <footer className="border-t border-[var(--brand-border)] pt-8">
            <p className="text-sm leading-7 text-[var(--brand-text-muted)]">
              {t("updated")} : {new Date().getFullYear()}
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}
