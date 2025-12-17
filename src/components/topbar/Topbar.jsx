import Image from "next/image";
import { FiMenu, FiBell } from "react-icons/fi";

export default function Topbar() {
  return (
    <header className="h-18 bg-white border-b border-black/10 px-6 flex items-center justify-between">
      {/* Left */}
      <div className="h-full flex items-center">
        <FiMenu className="text-2xl text-gray-600" />
      </div>

      {/* Right */}
      <div className="h-full flex items-center gap-4">
        <FiBell className="text-xl text-gray-600" />

        {/* Profile Image */}
        <div className="w-8 h-8 relative rounded-full overflow-hidden">
          <Image
            src="/images/profile.webp"
            alt="Profile"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </header>
  );
}
