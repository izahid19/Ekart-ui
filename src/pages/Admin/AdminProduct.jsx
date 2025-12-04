import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { setProducts } from '@/redux/productSlice'
import axios from 'axios'
import { Edit, Search, Trash2, Package } from 'lucide-react'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from '@/components/ui/textarea'
import ImageUpload from '@/components/ImageUpload'
import { BASE_URL } from '@/utils/config'

const AdminProduct = () => {
  const { products } = useSelector(store => store.product)
  const [sortOrder, setSortOrder] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [editProduct, setEditProduct] = useState(null)
  const [open, setOpen] = useState(false)
  const accessToken = localStorage.getItem("accessToken")
  const dispatch = useDispatch()

  let filteredProducts = products.filter((product) =>
    product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (sortOrder === "lowToHigh") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.productPrice - b.productPrice)
  }
  if (sortOrder === "highToLow") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.productPrice - a.productPrice)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setEditProduct(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("productName", editProduct.productName);
    formData.append("productDesc", editProduct.productDesc);
    formData.append("productPrice", editProduct.productPrice);
    formData.append("category", editProduct.category);
    formData.append("brand", editProduct.brand);

    const existingImages = editProduct.productImg
      .filter((img) => !(img instanceof File) && img.public_id)
      .map((img) => img.public_id);
    formData.append("existingImages", JSON.stringify(existingImages));

    editProduct.productImg
      .filter((img) => img instanceof File)
      .forEach((file) => {
        formData.append("files", file);
      });

    try {
      const res = await axios.put(
        `${BASE_URL}/product/update/${editProduct._id}`,
        formData,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      if (res.data.success) {
        toast.success("Product updated successfully");
        setOpen(false)
        const updatedProducts = products.map((p) =>
          p._id === editProduct._id ? res.data.product : p
        );
        dispatch(setProducts(updatedProducts));
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

  const deleteProductHandler = async (productId) => {
    try {
      const remainingProducts = products.filter((product) => product._id !== productId)
      const res = await axios.delete(`${BASE_URL}/product/delete/${productId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      })
      if (res.data.success) {
        toast.success(res.data.message)
        dispatch(setProducts(remainingProducts))
      }
    } catch (error) {
      toast.error("Something went wrong")
    }
  }

  return (
    <div className='max-w-7xl mx-auto'>
      <h1 className='text-3xl font-semibold tracking-tight mb-8'>Products</h1>

      <div className='flex flex-col sm:flex-row gap-4 mb-6'>
        <div className='relative flex-1'>
          <Input 
            type="text"
            placeholder="Search products..."
            className="w-full pr-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
          <Search className='absolute right-3 top-2.5 text-muted-foreground w-5 h-5' />
        </div>

        <Select onValueChange={(value) => setSortOrder(value)}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Sort by price" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="lowToHigh">Price: Low to High</SelectItem>
            <SelectItem value="highToLow">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className='flex flex-col gap-4'>
        {filteredProducts.length === 0 ? (
          <Card className='card-elevated p-12 text-center'>
            <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className='text-muted-foreground'>No products found</p>
          </Card>
        ) : (
          filteredProducts.map((product, index) => {
            return <Card key={index} className='card-elevated card-hover p-5'>
              <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                <div className='flex gap-4 items-center flex-1 min-w-0'>
                  <img 
                    src={product.productImg[0]?.url} 
                    alt={product.productName} 
                    className='w-20 h-20 object-cover rounded shrink-0' 
                  />
                  <div className='flex-1 min-w-0'>
                    <h1 className='font-semibold text-base line-clamp-2 mb-1'>
                      {product.productName}
                    </h1>
                    <p className='text-sm text-muted-foreground'>
                      {product.brand} • {product.category}
                    </p>
                    <p className='font-semibold text-accent mt-2 sm:hidden text-lg'>
                      ₹{product.productPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div className='hidden sm:flex items-center gap-6'>
                  <h1 className='font-semibold text-lg min-w-[100px] text-right'>
                    ₹{product.productPrice.toLocaleString('en-IN')}
                  </h1>
                  <div className='flex gap-2'>
                    <Dialog open={open} onOpenChange={setOpen}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => {setOpen(true); setEditProduct(product)}}
                        >
                          <Edit className='w-4 h-4' />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Edit Product</DialogTitle>
                          <DialogDescription>Make changes to your product here</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-4">
                          <div className="grid gap-2">
                            <Label>Product Name</Label>
                            <Input type="text" name="productName" value={editProduct?.productName} onChange={handleChange} required />
                          </div>
                          <div className="grid gap-2">
                            <Label>Price</Label>
                            <Input type="number" name="productPrice" value={editProduct?.productPrice} onChange={handleChange} required />
                          </div>
                          <div className='grid grid-cols-2 gap-4'>
                            <div className="grid gap-2">
                              <Label>Brand</Label>
                              <Input type="text" name="brand" value={editProduct?.brand} onChange={handleChange} required />
                            </div>
                            <div className="grid gap-2">
                              <Label>Category</Label>
                              <Input type="text" name="category" value={editProduct?.category} onChange={handleChange} required />
                            </div>
                          </div>
                          <div className="grid gap-2">
                            <Label>Description</Label>
                            <Textarea name="productDesc" value={editProduct?.productDesc} onChange={handleChange} className='min-h-[100px]' />
                          </div>
                          <ImageUpload productData={editProduct} setProductData={setEditProduct} />
                        </div>
                        <DialogFooter>
                          <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                          </DialogClose>
                          <Button onClick={handleSave} className='bg-accent hover:bg-accent/90'>Save changes</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="icon">
                          <Trash2 className='w-4 h-4 text-red-500' />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Product?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the product.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => deleteProductHandler(product._id)} className='bg-red-600 hover:bg-red-700'>
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>

                <div className='flex sm:hidden gap-2 justify-end'>
                  <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => {setOpen(true); setEditProduct(product)}}>
                        <Edit className='w-4 h-4 mr-1.5' />Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="w-[95vw] max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Edit Product</DialogTitle>
                      </DialogHeader>
                      <div className="flex flex-col gap-4">
                        <div className="grid gap-2">
                          <Label>Product Name</Label>
                          <Input type="text" name="productName" value={editProduct?.productName} onChange={handleChange} />
                        </div>
                        <div className="grid gap-2">
                          <Label>Price</Label>
                          <Input type="number" name="productPrice" value={editProduct?.productPrice} onChange={handleChange} />
                        </div>
                        <div className='grid grid-cols-2 gap-4'>
                          <div className="grid gap-2">
                            <Label>Brand</Label>
                            <Input type="text" name="brand" value={editProduct?.brand} onChange={handleChange} />
                          </div>
                          <div className="grid gap-2">
                            <Label>Category</Label>
                            <Input type="text" name="category" value={editProduct?.category} onChange={handleChange} />
                          </div>
                        </div>
                        <div className="grid gap-2">
                          <Label>Description</Label>
                          <Textarea name="productDesc" value={editProduct?.productDesc} onChange={handleChange} className='min-h-[80px]' />
                        </div>
                        <ImageUpload productData={editProduct} setProductData={setEditProduct} />
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleSave} className='bg-accent hover:bg-accent/90'>Save</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Trash2 className='w-4 h-4 mr-1.5 text-red-500' />Delete
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className='w-[95vw]'>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Product?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteProductHandler(product._id)} className='bg-red-600 hover:bg-red-700'>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </Card>
          })
        )}
      </div>
    </div>
  )
}

export default AdminProduct