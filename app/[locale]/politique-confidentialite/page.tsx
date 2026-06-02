import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("privacyPolicy.metadata");

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default function PolitiqueConfidentialitePage() {
  const t = useTranslations("privacyPolicy");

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
          {/* Responsable */}
          <section className="rounded-[var(--brand-radius-card)] border border-[var(--brand-border)] bg-[var(--brand-surface-alt)]/40 p-7">
            <h2
              className="mb-5 text-2xl"
              style={{
                fontFamily: "var(--brand-font-heading)",
              }}
            >
              {t("controller.title")}
            </h2>

            <div className="space-y-3 text-sm leading-7 text-[var(--brand-text-muted)] sm:text-base">
              <p>{t("controller.description")}</p>

              <p>{t("controller.contactText")}</p>

              <div className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5">
                <p className="text-[var(--brand-text)]">
                  Matthew ORBECK — DigiOnly
                </p>

                <a
                  href="mailto:digionlync@gmail.com"
                  className="mt-2 inline-flex text-[var(--brand-text-accent)] transition-colors hover:text-[var(--brand-primary)]"
                >
                  digionlync@gmail.com
                </a>
              </div>
            </div>
          </section>

          {/* Données collectées */}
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
              <p>{t("data.description")}</p>

              <ul className="space-y-2 pl-5 marker:text-[var(--brand-primary)] list-disc">
                <li>{t("data.items.booking")}</li>
                <li>{t("data.items.technical")}</li>
              </ul>

              <p>{t("data.footer")}</p>
            </div>
          </section>

          {/* Utilisation */}
          <section className="rounded-[var(--brand-radius-card)] border border-[var(--brand-border)] bg-[var(--brand-surface-alt)]/40 p-7">
            <h2
              className="mb-5 text-2xl"
              style={{
                fontFamily: "var(--brand-font-heading)",
              }}
            >
              {t("usage.title")}
            </h2>

            <div className="space-y-4 text-sm leading-7 text-[var(--brand-text-muted)] sm:text-base">
              <p>{t("usage.description")}</p>

              <ul className="space-y-2 pl-5 marker:text-[var(--brand-primary)] list-disc">
                <li>{t("usage.items.requests")}</li>
                <li>{t("usage.items.booking")}</li>
                <li>{t("usage.items.security")}</li>
              </ul>

              <p>{t("usage.footer")}</p>
            </div>
          </section>

          {/* Cookies */}
          <section className="rounded-[var(--brand-radius-card)] border border-[var(--brand-border)] bg-[var(--brand-surface-alt)]/40 p-7">
            <h2
              className="mb-5 text-2xl"
              style={{
                fontFamily: "var(--brand-font-heading)",
              }}
            >
              {t("cookies.title")}
            </h2>

            <div className="space-y-4 text-sm leading-7 text-[var(--brand-text-muted)] sm:text-base">
              <p>{t("cookies.description")}</p>

              <p>{t("cookies.footer")}</p>
            </div>
          </section>

          {/* Sécurité */}
          <section className="rounded-[var(--brand-radius-card)] border border-[var(--brand-border)] bg-[var(--brand-surface-alt)]/40 p-7">
            <h2
              className="mb-5 text-2xl"
              style={{
                fontFamily: "var(--brand-font-heading)",
              }}
            >
              {t("security.title")}
            </h2>

            <p className="text-sm leading-7 text-[var(--brand-text-muted)] sm:text-base">
              {t("security.description")}
            </p>
          </section>

          {/* Droits */}
          <section className="rounded-[var(--brand-radius-card)] border border-[var(--brand-border)] bg-[var(--brand-surface-alt)]/40 p-7">
            <h2
              className="mb-5 text-2xl"
              style={{
                fontFamily: "var(--brand-font-heading)",
              }}
            >
              {t("rights.title")}
            </h2>

            <div className="space-y-4 text-sm leading-7 text-[var(--brand-text-muted)] sm:text-base">
              <p>{t("rights.description")}</p>

              <ul className="space-y-2 pl-5 marker:text-[var(--brand-primary)] list-disc">
                <li>{t("rights.items.access")}</li>
                <li>{t("rights.items.rectification")}</li>
                <li>{t("rights.items.deletion")}</li>
                <li>{t("rights.items.opposition")}</li>
              </ul>

              <p>{t("rights.contact")}</p>

              <a
                href="mailto:digionlync@gmail.com"
                className="inline-flex rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-5 py-2 text-sm text-[var(--brand-text)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
              >
                digionlync@gmail.com
              </a>
            </div>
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
