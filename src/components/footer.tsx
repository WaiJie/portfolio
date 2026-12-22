export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--card-border)] bg-[var(--bg-soft)] px-4 py-6 text-center text-sm text-[var(--text-muted)]">
      <p>© {year}. All rights reserved. Project data and results are presented for portfolio purposes.</p>
    </footer>
  );
}
