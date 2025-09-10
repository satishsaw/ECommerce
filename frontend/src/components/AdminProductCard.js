import React, { useState } from 'react'
import { MdModeEditOutline, MdDelete } from "react-icons/md";
import AdminEditProduct from './AdminEditProduct';
import displayINRCurrency from '../helpers/displayCurrency';
import SummaryApi from '../common'; // ✅ import API endpoints

const AdminProductCard = ({
    data,
    fetchdata
}) => {
    const [editProduct, setEditProduct] = useState(false)

    // ✅ Handle delete product
    const handleDeleteProduct = async () => {
        try {
            const response = await fetch(SummaryApi.deleteProduct.url, {
                method: SummaryApi.deleteProduct.method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    productId: data._id   // send product ID to backend
                })
            })

            const result = await response.json()
            console.log("Delete response:", result)

            if (result.success) {
                // refresh product list
                fetchdata()
            } else {
                console.error("Delete failed:", result.message)
            }
        } catch (error) {
            console.error("Error deleting product:", error)
        }
    }

    return (
        <div className='bg-white p-4 rounded '>
            <div className='w-40'>
                <div className='w-32 h-32 flex justify-center items-center'>
                    <img src={data?.productImage[0]} className='mx-auto object-fill h-full' alt={data.productName}/>
                </div> 
                <h1 className='text-ellipsis line-clamp-2'>{data.productName}</h1>

                <div className='flex items-center justify-between mt-2'>
                    <p className='font-semibold'>
                        {displayINRCurrency(data.sellingPrice)}
                    </p>

                    <div className='flex gap-2'>
                        {/* Edit button */}
                        <div 
                            className='p-2 bg-green-100 hover:bg-green-600 rounded-full hover:text-white cursor-pointer'
                            onClick={()=>setEditProduct(true)}
                        >
                            <MdModeEditOutline/>
                        </div>

                        {/* Delete button */}
                        <div 
                            className='p-2 bg-red-100 hover:bg-red-600 rounded-full hover:text-white cursor-pointer'
                            onClick={handleDeleteProduct}
                        >
                            <MdDelete/>
                        </div>
                    </div>
                </div>
            </div>
            
            {
                editProduct && (
                    <AdminEditProduct 
                        productData={data} 
                        onClose={()=>setEditProduct(false)} 
                        fetchdata={fetchdata}
                    />
                )
            }
        </div>
    )
}

export default AdminProductCard
