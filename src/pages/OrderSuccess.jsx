import React from "react";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center gradient-mesh grid-texture p-6">
      <div className="card-elevated p-10 max-w-md w-full text-center">
        <div className="flex justify-center">
          <CheckCircle className="h-24 w-24 text-green-500" />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight mt-6">Payment Successful 🎉</h1>

        <p className="text-muted-foreground mt-3">
          Thank you for your purchase! Your order has been placed successfully.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <button onClick={() => navigate("/")} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-3 rounded-xl transition-smooth font-medium">
            Continue Shopping
          </button>

          <button onClick={() => navigate("/orders")} className="w-full border-2 border-accent/20 hover:border-accent/40 text-foreground py-3 rounded-xl transition-smooth">
            View My Orders
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;