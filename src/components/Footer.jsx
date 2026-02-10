export default function Footer() {
  return (
    <footer 
      className="py-8 border-t"
      style={{
        background: 'var(--color-bg)',
        borderColor: 'rgba(201, 169, 98, 0.1)'
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm" style={{ color: 'var(--color-secondary)' }}>
            © 2024 Shrawan Khatavkar. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a 
              href="#" 
              className="text-sm transition-colors hover:text-white"
              style={{ color: 'var(--color-secondary)' }}
            >
              Privacy
            </a>
            <a 
              href="#" 
              className="text-sm transition-colors hover:text-white"
              style={{ color: 'var(--color-secondary)' }}
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
