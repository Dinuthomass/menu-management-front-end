
import React, { useContext, useEffect, useState } from 'react';
import { Link, useParams} from 'react-router-dom';
import AddItem from '../Components/AddItem';
import EditItem from '../Components/EditItem';
import { deleteItemAPI, getAllItemsAPI } from '../service/allAPIS';
import { addItemResponseContext, editItemResponseContext } from '../ContextAPI/ContextShare';

function ItemsPage() {
     const { menuId } = useParams();
     const [allItems, setAllItems]=useState([]);
    const {addItemResponse, setAddItemResponse} = useContext(addItemResponseContext)
    const {editItemResponse, setEditItemResponse} = useContext(editItemResponseContext)

    const fetchAllItems = async() => {
        if(menuId){
            try{
                const result = await getAllItemsAPI(menuId)
                if(result.status === 200){
                    setAllItems(result.data);
                } else {
                    setAllItems([])
                }

            }catch(err){
                console.log("Error occured while fetching items",err);
                
            }
        } else {
            setAllItems([]);
        }
    }
    
    const handleDeleteItem = async (itemId) => {
        if(itemId){
            try{
                const result = await deleteItemAPI(menuId,itemId);
                if(result.status === 200){
                    fetchAllItems();
                } else {
                    console.log("Error occured while deleting item");
                }
            }catch(err){
                console.log("Error occured while deleting item",err);
            }
        }else {
            console.log("delete id not found");
            
        }
    }

    useEffect(() => {
        fetchAllItems();
    },[addItemResponse,editItemResponse])
     
  return (
    <>
    
      <div className='container mt-5'>
        <div className='row align-items-center mb-3'>
          <div className='col-12 col-md-6'>
            <Link to = "/dashboard"><h6><i class="fa-solid fa-arrow-left me-2"></i>Back to Dashboard</h6></Link>
          </div>
          <div className='col-12 col-md-6 text-md-end text-start mt-2 mt-md-0'>
            <AddItem menuId={menuId} />
          </div>
        </div>

     
        {
            allItems.length>0?allItems.map((item,index)=>(
                <div key={index} className="card border shadow rounded p-3 mb-3">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
            <h2 className='fs-5'>{item.name}</h2>
            <div className='d-flex gap-3 mt-2 mt-md-0'>
             <EditItem menuId={menuId} item={item}/>
              <i className="fa-solid fa-trash text-danger" role="button" onClick={()=>handleDeleteItem(item?._id)}></i>
            </div>
          </div>

          <p className='mt-2'>{item.descrption}</p>
          <h6 className='text-success fw-bold'>${item.price}</h6>

       
        </div>
            )) : 
            <p className='text-center text-danger'>Nothing to display</p>
        }
      </div>
    </>
  );
}

export default ItemsPage;


