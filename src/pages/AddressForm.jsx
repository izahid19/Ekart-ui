import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addAddress, deleteAddress, setCart, setSelectedAddress } from "@/redux/productSlice";
import axios from "axios";
import { toast } from "sonner";
import { BASE_URL } from "@/utils/config";
import { Loader2 } from "lucide-react";

const AddressForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  const { cart, addresses, selectedAddress } = useSelector((store) => store.product);
  const [showForm, setShowForm] = useState(addresses.length > 0 ? false : true);
  const [loadingOrder, setLoadingOrder] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const subtotal = cart?.totalPrice || 0;
  const shipping = subtotal > 50 ? 0 : 10;
  const tax = parseFloat((subtotal * 0.05).toFixed(2));
  const total = subtotal + shipping + tax;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    dispatch(addAddress(formData));
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    });
    setShowForm(false);
  };

  const accessToken = localStorage.getItem("accessToken");

  const handlePlaceOrder = async () => {
    if (selectedAddress === null || !addresses[selectedAddress]) {
      return toast.error("Please select or add a shipping address");
    }

    setLoadingOrder(true);
    try {
      const shippingAddress = addresses[selectedAddress];

      const orderPayload = {
        products: cart?.items?.map((item) => ({
          productId: item.productId._id,
          quantity: item.quantity,
        })),
        tax,
        shipping,
        amount: total,
        currency: "INR",
        shippingAddress,
      };

      const { data } = await axios.post(BASE_URL + "/orders/place-order", orderPayload, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (data.success) {
        toast.success("✅ Order placed successfully!");
        dispatch(setCart({ items: [], totalPrice: 0 }));
        navigate("/order-success");
      } else {
        toast.error(data.message || "Failed to place order");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong while placing order");
    } finally {
      setLoadingOrder(false);
    }
  };

  return (
    <div className="min-h-screen gradient-mesh">
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-semibold tracking-tight mb-8">
            {showForm ? "Delivery Address" : "Select Address"}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Address Form/List */}
            <div>
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="text-xl">
                    {showForm ? "Delivery Address" : "Saved Addresses"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 p-6">
                  {showForm ? (
                    <>
                      <div className="space-y-4">
                        {[
                          { id: "fullName", label: "Full Name", type: "text", placeholder: "John Doe" },
                          { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 9876543210" },
                          { id: "email", label: "Email", type: "email", placeholder: "john@example.com" },
                          { id: "address", label: "Address", type: "text", placeholder: "123 Street, Area" },
                        ].map(({ id, label, type, placeholder }) => (
                          <div key={id}>
                            <Label htmlFor={id} className="text-sm font-medium mb-2 block">{label}</Label>
                            <Input id={id} name={id} type={type} placeholder={placeholder} required value={formData[id]} onChange={handleChange} />
                          </div>
                        ))}

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="city" className="text-sm font-medium mb-2 block">City</Label>
                            <Input id="city" name="city" type="text" placeholder="Kolkata" value={formData.city} onChange={handleChange} />
                          </div>
                          <div>
                            <Label htmlFor="state" className="text-sm font-medium mb-2 block">State</Label>
                            <Input id="state" name="state" type="text" placeholder="West Bengal" value={formData.state} onChange={handleChange} />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="zip" className="text-sm font-medium mb-2 block">Zip Code</Label>
                            <Input id="zip" name="zip" type="number" placeholder="700001" value={formData.zip} onChange={handleChange} />
                          </div>
                          <div>
                            <Label htmlFor="country" className="text-sm font-medium mb-2 block">Country</Label>
                            <Input id="country" name="country" type="text" placeholder="India" value={formData.country} onChange={handleChange} />
                          </div>
                        </div>
                      </div>

                      <Button onClick={handleSave} className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground">
                        Save & Continue
                      </Button>
                    </>
                  ) : (
                    <div className="space-y-4">
                      {addresses.map((addr, index) => (
                        <div key={index} className={`border p-4 rounded-lg cursor-pointer relative transition-smooth ${
                          selectedAddress === index ? "border-accent bg-accent/5" : "border-border hover:border-accent/50"
                        }`} onClick={() => dispatch(setSelectedAddress(index))}>
                          <p className="font-medium pr-16">{addr.fullName}</p>
                          <p className="text-sm text-muted-foreground mt-1">{addr.phone}</p>
                          <p className="text-sm text-muted-foreground">{addr.email}</p>
                          <p className="text-sm text-muted-foreground mt-2">
                            {addr.address}, {addr.city}, {addr.state}, {addr.zip}, {addr.country}
                          </p>
                          <button onClick={(e) => { e.stopPropagation(); dispatch(deleteAddress(index)); }} className="absolute top-3 right-3 text-red-500 hover:text-red-700 text-sm font-medium">
                            Delete
                          </button>
                        </div>
                      ))}

                      <Button variant="outline" className="w-full" onClick={() => setShowForm(true)}>
                        + Add New Address
                      </Button>

                      <Button disabled={selectedAddress === null || loadingOrder} onClick={handlePlaceOrder} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-50">
                        {loadingOrder ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Placing Order...</>) : ("Place Order")}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:sticky lg:top-24 h-fit">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="text-xl">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-6">
                  {!cart?.items?.length ? (
                    <div className="space-y-3">
                      <div className="h-5 w-3/4 bg-muted rounded animate-pulse"></div>
                      <div className="h-5 w-1/2 bg-muted rounded animate-pulse"></div>
                      <div className="h-5 w-full bg-muted rounded animate-pulse"></div>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between text-sm">
                        <span>Subtotal ({cart?.items?.length || 0} items)</span>
                        <span className="font-medium">₹{subtotal?.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Shipping</span>
                        <span className="font-medium">₹{shipping.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Tax (5%)</span>
                        <span className="font-medium">₹{tax.toLocaleString("en-IN")}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>₹{total.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="text-xs text-muted-foreground pt-4 space-y-1">
                        <p>• Free shipping on orders over ₹50</p>
                        <p>• 30-day return policy</p>
                        <p>• Secure checkout</p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressForm;
