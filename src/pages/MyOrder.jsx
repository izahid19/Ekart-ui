import { Button } from "@/components/ui/button";
import axios from "axios";
import { Loader2, MapPin, PackageX } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/config";

const MyOrder = () => {
  const navigate = useNavigate();
  const [userOrder, setUserOrder] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  const getUserOrders = async (pageNumber = 1, append = false) => {
    try {
      if (pageNumber === 1) setLoading(true);
      else setLoadingMore(true);

      const accessToken = localStorage.getItem("accessToken");
      const res = await axios.get(`${BASE_URL}/orders/myorder?page=${pageNumber}&limit=10`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (res.data.success) {
        const newOrders = res.data.orders || [];
        setUserOrder((prev) => (append ? [...prev, ...newOrders] : newOrders));
        setTotalPages(res.data.totalPages);
      }
    } catch (error) {
      console.error("Error fetching user orders:", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    getUserOrders(1);
  }, []);

  const handleLoadMore = () => {
    if (page < totalPages) {
      const nextPage = page + 1;
      setPage(nextPage);
      getUserOrders(nextPage, true);
    }
  };

  return (
    <div className="px-4 sm:px-6 py-6 flex flex-col gap-6">
      {loading ? (
        <div className="space-y-6 w-full">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card-elevated p-6 animate-pulse">
              <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
              <div className="h-4 bg-muted rounded w-1/3 mb-3"></div>
              <div className="h-32 bg-muted rounded mb-3"></div>
              <div className="h-4 bg-muted rounded w-1/4"></div>
            </div>
          ))}
        </div>
      ) : userOrder.length === 0 ? (
        <div className="card-elevated p-12 text-center">
          <PackageX className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No orders found</h3>
          <p className="text-muted-foreground mb-6">You haven't placed any orders yet</p>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => navigate("/products")}>
            Start Shopping
          </Button>
        </div>
      ) : (
        <>
          <div className="space-y-6 w-full">
            {userOrder.map((order) => (
              <div key={order._id} className="card-elevated p-6 card-hover">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-2">
                  <h2 className="text-lg font-semibold">
                    Order ID: <span className="text-muted-foreground break-all text-sm">{order._id}</span>
                  </h2>
                  <p className="text-sm">
                    <span className="font-medium">Amount:</span>{" "}
                    <span className="font-bold text-accent">₹{order.amount?.toFixed(2)}</span>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {order.user?.firstName || "Unknown"} {order.user?.lastName || ""} • {order.user?.email || "N/A"}
                    </p>
                  </div>
                  <span className={`text-white px-3 py-1 rounded-md text-xs font-medium self-start sm:self-center ${
                    order.status === "Paid" ? "bg-green-500" : order.status === "Failed" ? "bg-red-500" : "bg-orange-400"
                  }`}>
                    {order.status}
                  </span>
                </div>

                {order.shippingAddress && (
                  <div className="bg-muted/50 p-4 rounded-lg mb-4">
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="h-4 w-4 mt-1 text-accent shrink-0" />
                      <div>
                        <p className="font-medium">{order.shippingAddress.fullName}</p>
                        <p className="text-muted-foreground">{order.shippingAddress.address}</p>
                        <p className="text-muted-foreground">
                          {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.postalCode || order.shippingAddress.zip}
                        </p>
                        <p className="text-muted-foreground text-xs">
                          {order.shippingAddress.country || "India"} | {order.shippingAddress.phone}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="font-medium mb-3 text-sm">Products:</h3>
                  <ul className="space-y-2">
                    {order.products.map((product, index) => (
                      <li key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-muted/30 p-3 rounded-lg gap-3">
                        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate(`/products/${product?.productId?._id}`)}>
                          <img src={product.productId?.productImg?.[0]?.url} alt={product.productId?.productName} className="w-16 h-16 object-cover rounded-md" />
                          <div className="flex flex-col">
                            <span className="font-medium line-clamp-2 text-sm">{product.productId?.productName}</span>
                            <span className="text-xs text-muted-foreground">ID: {product.productId?._id}</span>
                          </div>
                        </div>
                        <span className="font-semibold text-sm">₹{product.productId?.productPrice} × {product.quantity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 text-xs text-muted-foreground">
                  Placed on: {new Date(order.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                </div>
              </div>
            ))}
          </div>

          {page < totalPages && (
            <div className="flex justify-center mt-6">
              <Button onClick={handleLoadMore} disabled={loadingMore} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                {loadingMore ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Loading...</>) : ("Load More")}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MyOrder;
