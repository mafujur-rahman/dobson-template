export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="px-6 py-4 flex flex-col md:flex-row items-center justify-between text-lg text-gray-600">
        <p>© {currentYear} Stockogen. All Rights Reserved.</p>

        <p>
          Made by{" "}
          <span className="text-blue-600 font-medium cursor-pointer hover:underline">
            Ethical Den
          </span>
        </p>
      </div>
    </footer>
  );
}
