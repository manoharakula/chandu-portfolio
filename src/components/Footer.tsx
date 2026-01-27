export function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Chandu Goud. All rights reserved.
        </p>

        <p className="text-sm text-muted-foreground">
          <span className="text-primary">Chandu Goud</span> — Writer–Director
        </p>
      </div>
    </footer>
  );
}
