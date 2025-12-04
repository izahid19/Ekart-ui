import React from "react";
import { Link } from 'react-router-dom';
// import Logo from '../assets/Logo.png'
import {
  FaFacebook,
  FaInstagram,
  FaPinterest,
  FaTwitterSquare,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Column 1: Brand */}
          <div>
            <Link to="/" className="flex items-center mb-4">
              <h2 className="text-2xl font-bold tracking-tight">
                E<span className="text-accent">KART</span>
              </h2>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium electronics at unbeatable prices. Your trusted destination for quality tech.
            </p>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Shop</h3>
            <ul className="space-y-2.5">
              <FooterLink to="/products">All Products</FooterLink>
              <FooterLink to="/products">Best Sellers</FooterLink>
              <FooterLink to="/products">New Arrivals</FooterLink>
              <FooterLink to="/products">Deals</FooterLink>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2.5">
              <FooterLink to="/contact-us">About Us</FooterLink>
              <FooterLink to="/contact-us">Contact</FooterLink>
              <FooterLink to="/contact-us">Careers</FooterLink>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2.5">
              <FooterLink to="/terms">Terms & Conditions</FooterLink>
              <FooterLink to="/refund">Refund Policy</FooterLink>
              <FooterLink to="/shipping">Shipping Policy</FooterLink>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} E<span className="text-accent font-semibold">KART</span>. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Footer Link Component with hover effect
const FooterLink = ({ to, children }) => (
  <li>
    <Link
      to={to}
      className="text-sm text-muted-foreground hover:text-foreground transition-smooth inline-block"
    >
      {children}
    </Link>
  </li>
);

export default Footer;
