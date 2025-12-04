import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "@/redux/productSlice";
import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";
import axios from "axios";
import { BASE_URL } from "@/utils/config";

const ProductDesc = ({ product }) => {
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.product);
  const accessToken = localStorage.getItem("accessToken");
  const [quantity, setQuantity] = useState(1);

  const addToCart = async (productId) => {
    try {
      if (accessToken) {
        const res = await axios.post(
          `${BASE_URL}/cart/add`,
          { productId, quantity },
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );

        if (res.data.success) {
          toast.success("Product added to cart");
          dispatch(setCart(res.data.cart));
          localStorage.removeItem("guestCart");
        }
      } else {
        const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
        const existing = guestCart.find((item) => item.productId === productId);

        if (existing) {
          existing.quantity += Number(quantity);
        } else {
          guestCart.push({
            productId,
            quantity: Number(quantity),
            product,
          });
        }

        localStorage.setItem("guestCart", JSON.stringify(guestCart));
        dispatch(setCart({ items: guestCart }));
        toast.success("Product added to cart (Guest)");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while adding to cart");
    }
  };

  return (
    <div className="flex flex-col gap-6 px-2 sm:px-0">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          {product.productName}
        </h1>
        <p className="text-muted-foreground text-sm">
          {product.category} • {product.brand}
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-3xl font-bold text-accent">
          ₹{product.productPrice?.toLocaleString("en-IN")}
        </p>
        <p className="text-sm text-muted-foreground">Inclusive of all taxes</p>
      </div>

      <div className="border-t border-border pt-6">
        <p className="text-foreground leading-relaxed">
          {product.productDesc}
        </p>
      </div>

      <div className="flex flex-col gap-4 pt-4">
        <Button
          onClick={() => addToCart(product._id)}
          className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-max"
          size="lg"
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          Add to Cart
        </Button>
      </div>

      <div className="border-t border-border pt-6 space-y-2 text-sm text-muted-foreground">
        <p>• Free shipping on orders over ₹50</p>
        <p>• 30-day return policy</p>
        <p>• Secure checkout</p>
      </div>
    </div>
  );
};

export default ProductDesc;
