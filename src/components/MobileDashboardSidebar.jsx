import { LayoutDashboard, PackagePlus, PackageSearch, Users, X, Menu, ShoppingBag } from 'lucide-react'
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Button } from '@/components/ui/button';

const MobileDashboardSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { to: '/dashboard/sales', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/dashboard/add-product', icon: PackagePlus, label: 'Add Product' },
    { to: '/dashboard/products', icon: PackageSearch, label: 'Products' },
    { to: '/dashboard/users', icon: Users, label: 'Users' },
    { to: '/dashboard/orders', icon: ShoppingBag, label: 'Orders' },
  ];

  const closeSidebar = () => setIsOpen(false);
  const openSidebar = () => setIsOpen(true);

  return (
    <div className="md:hidden w-full bg-card/50 backdrop-blur-sm border-b border-border z-40">
      <div className="p-4">
        <Button
          onClick={openSidebar}
          className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-sm px-4 py-2 font-medium"
        >
          <Menu className="w-4 h-4 mr-2" />
          Menu
        </Button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
          onClick={closeSidebar}
        />
      )}

      <div
        className={`
          fixed top-0 left-0 h-screen bg-card border-r border-border z-[70] 
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          w-[280px] shadow-2xl
        `}
      >
        <div className='flex items-center justify-between p-4 border-b border-border'>
          <h2 className='text-xl font-semibold'>Admin Menu</h2>
          <Button
            onClick={closeSidebar}
            className="bg-transparent hover:bg-muted"
            size="icon"
            variant="ghost"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <nav className='p-4 space-y-2 overflow-y-auto h-[calc(100vh-80px)]'>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-lg transition-smooth ${
                    isActive
                      ? 'bg-accent text-accent-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`
                }
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className='text-sm font-medium'>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className='absolute bottom-0 left-0 right-0 p-4 bg-muted/50 border-t border-border'>
          <p className='text-xs text-center text-muted-foreground'>Admin Dashboard v1.0</p>
        </div>
      </div>
    </div>
  );
};

export default MobileDashboardSidebar;