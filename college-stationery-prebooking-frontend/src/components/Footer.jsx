// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="border-t border-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-gray-500">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p>© {new Date().getFullYear()} Somaiya Pay</p>
          <p>Made for Students</p>
        </div>
      </div>
    </footer>
  );
}


