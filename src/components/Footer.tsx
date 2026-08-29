export function Footer() {
  return (
    <footer className="border-border bg-surface border-t">
      <div className="container-page py-8 text-sm text-muted">
        © {new Date().getFullYear()} Logo. All rights reserved.
      </div>
    </footer>
  );
}
