import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import axios from 'axios'
import { ArrowLeft, MapPin, PackageX } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { BASE_URL } from '@/utils/config'

const ShowUserOrders = () => {
  const params = useParams()
  const navigate = useNavigate()
  const [userOrder, setUserOrder] = useState([])
  const [loading, setLoading] = useState(true)

  const getUserOrders = async () => {
    const accessToken = localStorage.getItem('accessToken')
    try {
      const res = await axios.get(`${BASE_URL}/orders/user-order/${params.userId}`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      })
      if (res.data.success) {
        const sortedOrders = res.data.orders.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )
        setUserOrder(sortedOrders)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getUserOrders()
  }, [])

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Button onClick={() => navigate(-1)} variant="outline" size="icon">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-3xl font-semibold tracking-tight">User Orders</h1>
      </div>

      {loading ? (
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="card-elevated">
              <CardContent className="p-6 space-y-4">
                <div className="h-4 bg-muted rounded w-1/3 animate-pulse"></div>
                <div className="h-4 bg-muted rounded w-1/2 animate-pulse"></div>
                <div className="h-24 bg-muted rounded animate-pulse"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : userOrder.length === 0 ? (
        <Card className="card-elevated">
          <CardContent className="py-12 text-center">
            <PackageX className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground">No orders found for this user</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {userOrder.map((order) => (
            <Card key={order._id} className="card-elevated card-hover">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4 pb-4 border-b border-border">
                  <div className="flex-1 min-w-0">
                    <h2 className="font-semibold mb-1">Order ID</h2>
                    <p className="text-sm text-muted-foreground font-mono break-all">{order._id}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
                    <p className="text-xl font-bold text-accent">{order.currency} {order.amount.toFixed(2)}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
                  <div>
                    <p className="text-sm mb-1">
                      <span className="font-medium">Customer:</span> {order.user?.firstName || "Unknown"} {order.user?.lastName}
                    </p>
                    <p className="text-sm text-muted-foreground">{order.user?.email || "N/A"}</p>
                  </div>
                  <span className={`${
                    order.status === "Paid" ? "bg-green-100 text-green-700" :
                    order.status === "Failed" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                  } px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap self-start sm:self-auto`}>
                    {order.status}
                  </span>
                </div>

                {order.shippingAddress && (
                  <div className="bg-muted/50 rounded-lg p-4 mb-4 flex items-start gap-3">
                    <MapPin className="text-accent w-5 h-5 mt-1 shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium mb-1">Shipping Address:</p>
                      <p>{order.shippingAddress.fullName}</p>
                      <p className="text-muted-foreground">{order.shippingAddress.address}</p>
                      <p className="text-muted-foreground">
                        {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode || order.shippingAddress.zip}
                      </p>
                      <p className="text-muted-foreground">{order.shippingAddress.country || "India"}</p>
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="font-medium mb-3">Products:</h3>
                  <div className="space-y-3">
                    {order.products.map((product, index) => (
                      <div key={index} className="flex items-center gap-4 bg-muted/30 p-4 rounded-lg">
                        <img
                          onClick={() => navigate(`/products/${product?.productId?._id}`)}
                          src={product.productId?.productImg?.[0].url}
                          alt={product.productId?.productName}
                          className="w-20 h-20 object-cover rounded cursor-pointer hover:opacity-80 transition shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium line-clamp-2 mb-1">{product.productId?.productName}</p>
                          <p className="text-xs text-muted-foreground font-mono break-all">ID: {product?.productId?._id}</p>
                        </div>
                        <p className="font-semibold whitespace-nowrap">
                          ₹{product.productId?.productPrice.toLocaleString("en-IN")} × {product.quantity}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default ShowUserOrders
