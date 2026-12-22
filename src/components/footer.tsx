export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--card-border)] bg-[var(--bg-soft)] px-4 py-6 text-center text-sm text-[var(--text-muted)]">
      <div className="flex flex-col items-center gap-4 lg:grid lg:grid-cols-3 lg:items-center">
        <span className="hidden lg:block" aria-hidden="true" />
        <p className="text-center">© {year}. All rights reserved. Project data and results are presented for portfolio purposes.</p>
        <a
          href="https://www.simpleanalytics.com?referral=havep&utm_source=waijie.github.io&utm_content=badge"
          referrerPolicy="origin"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 lg:justify-self-end"
        >
          <img
            src="https://simpleanalyticsbadges.com/waijie.github.io?background-light=transparent&text-light=7a6b58&logo-light=8a6414&border-light=7a6b58&background-dark=transparent&text-dark=9ca3af&logo-dark=22d3ee&border-dark=9ca3af&radius=3&border-width=1"
            width="210"
            height="50"
            alt="Simple Analytics"
            loading="lazy"
            referrerPolicy="no-referrer"
            crossOrigin="anonymous"
          />
        </a>
      </div>
    </footer>
  );
}
