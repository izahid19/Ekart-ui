import axios from "axios";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "@/utils/config";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, ShoppingBag } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const accessToken = localStorage.getItem("accessToken");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get(`${BASE_URL}/orders/all`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (data.success) setOrders(data.orders);
      } catch (error) {
        console.error("❌ Failed to fetch admin orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [accessToken]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-accent" />
          <p className="text-muted-foreground">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-semibold tracking-tight mb-8">All Orders</h1>

      {orders.length === 0 ? (
        <Card className="card-elevated">
          <CardContent className="py-12 text-center">
            <ShoppingBag className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground">No orders found</p>
          </CardContent>
        </Card>
      ) : (
        <Card className="card-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Order ID</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Customer</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order._id}
                    className="border-b border-border hover:bg-muted/30 cursor-pointer transition-smooth"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <td className="px-4 py-3 font-mono text-xs truncate max-w-[150px]">{order._id}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-sm">{order.user?.firstName} {order.user?.lastName}</div>
                      <div className="text-xs text-muted-foreground">{order.user?.email}</div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-sm">₹{order.amount.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        order.status === "Paid" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                        order.status === "Pending" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                        "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle>Order Details</DialogTitle>
                <DialogDescription className="font-mono text-xs">ID: {selectedOrder._id}</DialogDescription>
              </DialogHeader>

              <div className="mt-4 space-y-4">
                <div>
                  <h3 className="font-semibold mb-1">Customer Information</h3>
                  <p className="text-sm">{selectedOrder.user?.firstName} {selectedOrder.user?.lastName}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrder.user?.email}</p>
                </div>

                {selectedOrder.shippingAddress && (
                  <div>
                    <h3 className="font-semibold mb-1">Shipping Address</h3>
                    <p className="text-sm">{selectedOrder.shippingAddress.fullName}</p>
                    <p className="text-sm text-muted-foreground">{selectedOrder.shippingAddress.phone}</p>
                    <p className="text-sm text-muted-foreground">
                      {selectedOrder.shippingAddress.address}, {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.postalCode || selectedOrder.shippingAddress.zip}
                    </p>
                    <p className="text-sm text-muted-foreground">{selectedOrder.shippingAddress.country}</p>
                  </div>
                )}

                <div>
                  <h3 className="font-semibold mb-2">Products</h3>
                  <div className="bg-muted/50 rounded-lg p-3 space-y-2">
                    {selectedOrder.products.map((p, idx) => (
                      <div key={idx} className="flex justify-between text-sm border-b border-border last:border-none pb-1">
                        <span>{p.productId?.productName || 'Unknown Product'}</span>
                        <span>× {p.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between border-t border-border pt-3">
                  <span className="font-semibold">Total Amount:</span>
                  <span className="font-bold text-accent">₹{selectedOrder.amount.toLocaleString("en-IN")}</span>
                </div>

                <div>
                  <span className="font-semibold">Status: </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    selectedOrder.status === "Paid" ? "bg-green-100 text-green-700" :
                    selectedOrder.status === "Pending" ? "bg-yellow-100 text-yellow-700" :
                    "bg-red-100 text-red-700"
                  }`}>
                    {selectedOrder.status}
                  </span>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminOrders;
