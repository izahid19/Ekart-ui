import React, { useEffect, useState } from "react";
import { ShoppingCart, Menu, X, Lock, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { BASE_URL } from "@/utils/config";
import axios from "axios";
import { toast } from "sonner";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "@/redux/userSlice";
import { setCart } from "@/redux/productSlice";

const Navbar = () => {
  const { user } = useSelector((state) => state.user);
  const { cart } = useSelector((state) => state.product);
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const admin = user && user.role === "admin";
  const API = `${BASE_URL}/cart`;

  // Scroll effect for navbar opacity
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const loadCart = async () => {
    try {
      if (accessToken) {
        const res = await axios.get(API, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (res.data.success) {
          const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];

          if (guestCart.length > 0) {
            for (const item of guestCart) {
              await axios.post(
                `${BASE_URL}/cart/add`,
                { productId: item.productId, quantity: item.quantity },
                { headers: { Authorization: `Bearer ${accessToken}` } }
              );
            }
            localStorage.removeItem("guestCart");
          }

          const updated = await axios.get(API, {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          dispatch(setCart(updated.data.cart));
        }
      } else {
        const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
        dispatch(setCart({ items: guestCart }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadCart();
  }, [dispatch, accessToken]);

  const handleLogout = async () => {
    try {
      const response = await axios.post(
        `${BASE_URL}/user/logout`,
        {},
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      if (response.data.success) {
        dispatch(setUser(null));
        localStorage.removeItem("accessToken");
        toast.success(response.data.message);
        navigate("/");
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setShowLogoutModal(false);
      setMenuOpen(false);
    }
  };

  return (
    <>
      <header 
        className={`fixed w-full z-50 border-b transition-all duration-300 ${
          scrolled 
            ? 'bg-background/95 backdrop-blur-sm border-border shadow-sm' 
            : 'bg-background/60 backdrop-blur-md border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              E<span className="text-accent">KART</span>
            </h1>
          </Link>

          {/* Mobile Icons */}
          <div className="flex items-center gap-4 md:hidden">
            <Link to="/cart" className="relative group">
              <ShoppingCart className="w-6 h-6 transition-transform duration-200 group-hover:scale-110" />
              {cart?.items?.length > 0 && (
                <span className="bg-accent text-accent-foreground rounded-full absolute -top-2 -right-3 px-1.5 min-w-[20px] h-5 flex items-center justify-center text-xs font-semibold animate-scale-in">
                  {cart.items.length}
                </span>
              )}
            </Link>

            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="transition-smooth hover:opacity-70"
            >
              {menuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-10 justify-between items-center">
            <ul className="flex gap-8 items-center text-[15px] font-medium">
              <NavLink to="/products">Shop</NavLink>
              {user && (
                <NavLink to={`/profile/${user._id}`}>
                  <User className="w-4 h-4 inline mr-1.5" />
                  {user.firstName}
                </NavLink>
              )}
              {admin && (
                <NavLink to={"/dashboard/sales"}>Dashboard</NavLink>
              )}
            </ul>

            <div className="flex items-center gap-5">
              <Link to={"/cart"} className="relative group">
                <ShoppingCart className="w-6 h-6 transition-transform duration-200 group-hover:scale-110" />
                {cart?.items?.length > 0 && (
                  <span className="bg-accent text-accent-foreground rounded-full absolute -top-2 -right-3 px-1.5 min-w-[20px] h-5 flex items-center justify-center text-xs font-semibold">
                    {cart.items.length}
                  </span>
                )}
              </Link>
              {user ? (
                <Button
                  onClick={() => setShowLogoutModal(true)}
                  size="sm"
                  className="font-medium bg-red-600 hover:bg-red-700 text-white transition-smooth"
                >
                  Logout
                </Button>
              ) : (
                <Link to="/login">
                  <Button 
                    size="sm"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium transition-smooth"
                  >
                    Login
                  </Button>
                </Link>
              )}
            </div>
          </nav>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="md:hidden bg-card border-t border-border animate-fade-up">
            <ul className="flex flex-col p-4 space-y-3 font-medium text-foreground">
              <MobileNavLink to="/products" onClick={() => setMenuOpen(false)}>
                Shop
              </MobileNavLink>

              {user && (
                <MobileNavLink to={`/profile/${user._id}`} onClick={() => setMenuOpen(false)}>
                  Profile
                </MobileNavLink>
              )}
              {admin && (
                <MobileNavLink
                  to="/dashboard/sales"
                  onClick={() => setMenuOpen(false)}
                >
                  Dashboard
                </MobileNavLink>
              )}

              <div className="flex items-center gap-3 pt-3 border-t border-border">
                {user ? (
                  <Button
                    onClick={() => setShowLogoutModal(true)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-medium"
                  >
                    Logout
                  </Button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="w-full"
                  >
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground w-full font-medium">
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </ul>
          </div>
        )}
      </header>

      {/* Logout Modal */}
      <AlertDialog open={showLogoutModal} onOpenChange={setShowLogoutModal}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Logout</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to logout?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogout}>
              Yes, Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

// Desktop Nav Link Component with underline animation
const NavLink = ({ to, children }) => (
  <Link to={to}>
    <li className="relative group cursor-pointer transition-smooth hover:text-foreground text-muted-foreground">
      {children}
      <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-accent transition-all duration-200 group-hover:w-full group-hover:left-0" />
    </li>
  </Link>
);

// Mobile Nav Link Component
const MobileNavLink = ({ to, onClick, children }) => (
  <Link to={to} onClick={onClick}>
    <li className="hover:text-accent transition-smooth py-2">
      {children}
    </li>
  </Link>
);

export default Navbar;
