import React from "react";
import { motion } from "framer-motion";
import { Skeleton } from "./ui/skeleton";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "@/redux/productSlice";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { BASE_URL } from "@/utils/config";
import { ArrowUpRight } from "lucide-react";

const ProductCard = ({ product, loading }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const { cart } = useSelector((store) => store.product);

  const { _id, productImg, productName, productPrice } = product || {};

  // Add to Cart handler
  const addToCart = async (productId, e) => {
    e.stopPropagation();
    try {
      if (accessToken) {
        const res = await axios.post(
          `${BASE_URL}/cart/add`,
          { productId },
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );
        if (res.data.success) {
          toast.success("Added to cart");
          dispatch(setCart(res.data.cart));
          localStorage.removeItem("guestCart");
        }
      } else {
        const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
        const existing = guestCart.find((item) => item.productId === productId);

        if (existing) existing.quantity += 1;
        else guestCart.push({ productId, quantity: 1, product });

        localStorage.setItem("guestCart", JSON.stringify(guestCart));
        dispatch(setCart({ items: guestCart }));
        toast.success("Added to cart");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to add product");
    }
  };

  // Shimmer while loading
  if (loading) {
    return (
      <div className="bg-card rounded-2xl p-4 space-y-4 border border-border">
        <Skeleton className="w-full aspect-square rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="w-3/4 h-5" />
          <Skeleton className="w-1/2 h-6" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      onClick={() => navigate(`/products/${_id}`)}
      className="relative group cursor-pointer"
    >
      {/* Main Card */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden">
        {/* Product Image */}
        <div className="relative aspect-square mb-4 rounded-xl overflow-hidden bg-muted/30">
          <img
            src={productImg?.[0]?.url}
            alt={productName}
            className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground line-clamp-2 text-base leading-snug">
            {productName}
          </h3>
          
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-accent">
              ₹{productPrice?.toLocaleString()}
            </span>
            
            {/* Arrow Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 45 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => addToCart(_id, e)}
              className="p-2 rounded-full bg-accent/10 hover:bg-accent text-accent hover:text-accent-foreground transition-all"
            >
              <ArrowUpRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Decorative gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default ProductCard;
