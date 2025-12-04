import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { setUser } from "@/redux/userSlice";
import axios from "axios";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import userLogo from "../assets/user_image.png";
import MyOrder from "./MyOrder";
import { BASE_URL } from "@/utils/config";

const Profile = () => {
  const { user } = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const params = useParams();
  const userId = params.userId;

  const [updateUser, setUpdateUser] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phoneNo: user?.phoneNo || "",
    address: user?.address || "",
    city: user?.city || "",
    zipCode: user?.zipCode || "",
    profilePic: user?.profilePic || "",
    role: user?.role || "",
  });

  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setUpdateUser({ ...updateUser, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setUpdateUser({ ...updateUser, profilePic: URL.createObjectURL(selectedFile) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const accessToken = localStorage.getItem("accessToken");
    try {
      const formData = new FormData();
      Object.keys(updateUser).forEach((key) => {
        if (key !== "profilePic") formData.append(key, updateUser[key]);
      });
      if (file) formData.append("file", file);

      const res = await axios.put(`${BASE_URL}/user/update-user/${userId}`, formData, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data.success) {
        toast.success(res.data.message);
        dispatch(setUser(res.data.data));
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to update profile");
    }
  };

  return (
    <div className="min-h-screen gradient-mesh">
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue="profile" className="max-w-7xl mx-auto">
          <TabsList className="flex justify-center gap-2 card-elevated p-1">
            <TabsTrigger value="profile" className="px-6 py-2 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-md transition-smooth">
              Profile
            </TabsTrigger>
            <TabsTrigger value="orders" className="px-6 py-2 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-md transition-smooth">
              Orders
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <div className="flex flex-col items-center mt-8">
              <h1 className="text-3xl font-semibold tracking-tight mb-8 text-center">Update Profile</h1>

              <div className="w-full flex flex-col lg:flex-row gap-10 items-center lg:items-start justify-center card-elevated p-8 rounded-lg">
                <div className="flex flex-col items-center">
                  <img src={updateUser?.profilePic || userLogo} alt="Profile" className="w-40 h-40 rounded-full object-cover border-4 border-accent/20" />
                  <Label className="mt-4 cursor-pointer bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-2 rounded-lg transition-smooth">
                    Change Picture
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                  </Label>
                </div>

                <form className="space-y-5 w-full max-w-md" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="block text-sm font-medium mb-2">First Name</Label>
                      <Input type="text" name="firstName" value={updateUser.firstName} onChange={handleChange} />
                    </div>
                    <div>
                      <Label className="block text-sm font-medium mb-2">Last Name</Label>
                      <Input type="text" name="lastName" value={updateUser.lastName} onChange={handleChange} />
                    </div>
                  </div>
                  <div>
                    <Label className="block text-sm font-medium mb-2">Email</Label>
                    <Input type="email" name="email" value={updateUser.email} disabled className="bg-muted cursor-not-allowed" />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium mb-2">Phone Number</Label>
                    <Input type="text" name="phoneNo" placeholder="Enter Your Contact Number" value={updateUser.phoneNo} onChange={handleChange} />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium mb-2">Address</Label>
                    <Input type="text" name="address" placeholder="Enter Your Address" value={updateUser.address} onChange={handleChange} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="block text-sm font-medium mb-2">City</Label>
                      <Input type="text" name="city" placeholder="Enter Your City" value={updateUser.city} onChange={handleChange} />
                    </div>
                    <div>
                      <Label className="block text-sm font-medium mb-2">Zip Code</Label>
                      <Input type="text" name="zipCode" placeholder="Enter Your Zip Code" value={updateUser.zipCode} onChange={handleChange} />
                    </div>
                  </div>
                  <Button type="submit" className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground">
                    Update Profile
                  </Button>
                </form>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="orders" className="mt-8">
            <MyOrder />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;
