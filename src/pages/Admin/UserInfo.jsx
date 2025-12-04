import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import userLogo from '../../assets/user_image.png'
import { toast } from 'sonner'
import { setUser } from '@/redux/userSlice'
import { useDispatch, useSelector } from 'react-redux'
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, Loader2 } from 'lucide-react'
import { BASE_URL } from '@/utils/config'

const UserInfo = () => {
    const [userDetails, setUserDetails] = useState(null)
    const [updateUser, setUpdateUser] = useState(null);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const { user } = useSelector(store => store.user);
    const params = useParams()
    const userId = params.id
    const dispatch = useDispatch()
    const navigate = useNavigate()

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
        setLoading(true);
        const accessToken = localStorage.getItem("accessToken");

        try {
            const formData = new FormData();
            formData.append("firstName", updateUser.firstName);
            formData.append("lastName", updateUser.lastName);
            formData.append("email", updateUser.email);
            formData.append("phoneNo", updateUser.phoneNo);
            formData.append("address", updateUser.address);
            formData.append("city", updateUser.city);
            formData.append("zipCode", updateUser.zipCode);
            formData.append("role", updateUser.role);

            if (file) {
                formData.append("file", file);
            }

            const res = await axios.put(
                `${BASE_URL}/user/update/${userId}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            if (res.data.success) {
                toast.success(res.data.message);
                const loggedInUserId = user?._id;
                if (userId === loggedInUserId) {
                    dispatch(setUser(res.data.user));
                    if (res.data.user.role !== "admin") {
                        navigate("/");
                    }
                }
            }
        } catch (error) {
            console.log(error);
            toast.error("Failed to update profile");
        } finally {
            setLoading(false);
        }
    };

    const getUserDetails = async () => {
        try {
            const res = await axios.get(`${BASE_URL}/user/get-user/${userId}`)
            if (res.data.success) {
                setUserDetails(res.data.user)
                setUpdateUser(res.data.user)
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getUserDetails()
    }, [])

    if (!updateUser) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-accent" />
                    <p className="text-muted-foreground">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className='max-w-4xl mx-auto'>
            <div className='flex items-center gap-4 mb-8'>
                <Button onClick={() => navigate(-1)} variant="outline" size="icon">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className='text-3xl font-semibold tracking-tight'>Update Profile</h1>
            </div>

            <Card className="card-elevated">
                <CardContent className="p-8">
                    <div className="flex flex-col items-center mb-8">
                        <img
                            src={updateUser?.profilePic || userLogo}
                            alt="Profile"
                            className="w-32 h-32 rounded-full object-cover border-4 border-accent/20"
                        />
                        <Label className="mt-4 cursor-pointer bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-2.5 rounded-lg transition">
                            Change Picture
                            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                        </Label>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label className="block mb-1.5">First Name</Label>
                                <Input type="text" name="firstName" value={updateUser?.firstName} onChange={handleChange} />
                            </div>
                            <div>
                                <Label className="block mb-1.5">Last Name</Label>
                                <Input type="text" name="lastName" value={updateUser?.lastName} onChange={handleChange} />
                            </div>
                        </div>

                        <div>
                            <Label className="block mb-1.5">Email</Label>
                            <Input type="email" name="email" value={updateUser?.email} disabled className="bg-muted cursor-not-allowed" />
                        </div>

                        <div>
                            <Label className="block mb-1.5">Phone Number</Label>
                            <Input type="text" name="phoneNo" value={updateUser?.phoneNo} onChange={handleChange} placeholder="+91 1234567890" />
                        </div>

                        <div>
                            <Label className="block mb-1.5">Address</Label>
                            <Input type="text" name="address" value={updateUser?.address} onChange={handleChange} placeholder="Street address" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label className="block mb-1.5">City</Label>
                                <Input type="text" name="city" value={updateUser?.city} onChange={handleChange} placeholder="City name" />
                            </div>
                            <div>
                                <Label className="block mb-1.5">Zip Code</Label>
                                <Input type="text" name="zipCode" value={updateUser?.zipCode} onChange={handleChange} placeholder="123456" />
                            </div>
                        </div>

                        <div className='space-y-2'>
                            <Label className="block">Role</Label>
                            <RadioGroup
                                value={updateUser?.role}
                                onValueChange={(value) => setUpdateUser({ ...updateUser, role: value })}
                                className='flex gap-6'
                            >
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="user" id="user" />
                                    <Label htmlFor="user" className="cursor-pointer">User</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="admin" id="admin" />
                                    <Label htmlFor="admin" className="cursor-pointer">Admin</Label>
                                </div>
                            </RadioGroup>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground py-3"
                        >
                            {loading ? (
                                <span className='flex items-center justify-center gap-2'>
                                    <Loader2 className='animate-spin w-5 h-5' />
                                    Updating...
                                </span>
                            ) : (
                                'Update Profile'
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

export default UserInfo