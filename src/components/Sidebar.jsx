import { ChartColumnBig, LayoutDashboard, PackagePlus, PackageSearch, Users, ShoppingBag } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='hidden fixed md:block border-r border-border bg-card/50 backdrop-blur-sm z-10 w-[280px] p-6 h-screen'>
      <div className='pt-10 space-y-2'>
        <NavLink 
          to='/dashboard/sales' 
          className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth text-sm font-medium ${
            isActive 
              ? "bg-accent text-accent-foreground shadow-sm" 
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </NavLink>
        
        <NavLink 
          to='/dashboard/add-product' 
          className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth text-sm font-medium ${
            isActive 
              ? "bg-accent text-accent-foreground shadow-sm" 
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <PackagePlus className="w-5 h-5" />
          <span>Add Product</span>
        </NavLink>
        
        <NavLink 
          to='/dashboard/products' 
          className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth text-sm font-medium ${
            isActive 
              ? "bg-accent text-accent-foreground shadow-sm" 
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <PackageSearch className="w-5 h-5" />
          <span>Products</span>
        </NavLink>
        
        <NavLink 
          to='/dashboard/users' 
          className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth text-sm font-medium ${
            isActive 
              ? "bg-accent text-accent-foreground shadow-sm" 
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Users className="w-5 h-5" />
          <span>Users</span>
        </NavLink>
        
        <NavLink 
          to='/dashboard/orders' 
          className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth text-sm font-medium ${
            isActive 
              ? "bg-accent text-accent-foreground shadow-sm" 
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span>Orders</span>
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar