import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { MAIN_NAV, PRODUCT_NAV } from "@/data/navigation";
import logo from "@/assets/mainlogo.png";
import SearchBox from "./SearchBox";
import { NavLink } from "react-router-dom";



const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <img src={logo} alt="Healthcare Logo" className="h-10 w-auto" />
          <span className="hidden text-md font-semibold text-gray-700 md:block">
            Curing People With Care
          </span>
        </NavLink>
        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
      {[...MAIN_NAV, ...PRODUCT_NAV].map((item) => (
  <NavLink
    key={item.path}
    to={item.path}
    className={({ isActive }) =>
      `group relative text-md font-medium transition-colors duration-300
       ${isActive ? "text-primary" : "text-gray-600 hover:text-primary"}`
    }
  >
    {item.label}
  </NavLink>
))}
        </nav>

        {/* Desktop Search */}
        <div className="hidden lg:block">
          <SearchBox />
        </div>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="w-48">
            <div className="flex flex-col gap-6 pt-6">
              <NavLink to="/" className="flex items-center gap-2">
                <img src={logo} alt="Logo" className="h-8" />
                <span className="text-sm font-semibold">
                  Curing People With Care
                </span>
              </NavLink>
              <SearchBox />
              <div className="flex flex-col gap-6">
                {[...MAIN_NAV, ...PRODUCT_NAV].map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className="text-sm text-center font-medium text-gray-700 hover:text-primary"
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Header;
