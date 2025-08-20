import React, { useContext, useEffect, useState } from 'react';
import AddMenu from '../Components/AddMenu';
import EditMenu from '../Components/EditMenu';
import { useNavigate } from 'react-router-dom';
import Header from '../Components/Header';
import { deleteMenuAPI, getAllMenusAPI } from '../service/allAPIS';
import { addMenuResponseContext, editMenuResponseContext } from '../ContextAPI/ContextShare';

function Dashboard() {
    const navigate = useNavigate();
    const [allMenus,setAllMenus] = useState([]);
     const {addMenuResponse, setAddMenuResponse} = useContext(addMenuResponseContext);
      const {editMenuResponse, setEditMenuResponse} = useContext(editMenuResponseContext)

    const handleView = (menuId) => {
      navigate(`/items/${menuId}`);
    }
    const fetchAllMenus = async () => {
        try{
            const result = await getAllMenusAPI();
            if(result.status === 200) {
                setAllMenus(result.data);
            } else {
                setAllMenus([]);
            }
        }catch(err){
            console.log("Error occured while fetching menus");
            
        }
    }

    const handleDeleteMenu = async (id) => {

        if(id){
            try{
                const result = await deleteMenuAPI(id);
                
                if(result.status === 200){
                    fetchAllMenus();
                }  else {
                    console.log("Error occured while deleting menu");
                }
            } catch(err){
                console.log("Error occured while deleting menu");
                
            }
        }else {
            alert("delete id not found")
        }
    }

    useEffect(() => {
        fetchAllMenus();
    }, [addMenuResponse,editMenuResponse])
  return (
    <>
    <Header/>
      <div className='container mt-5'>
        <div className='row align-items-center mb-3'>
          <div className='col-12 col-md-6'>
            <h1 className='fs-3 fs-md-1'>Menu Management</h1>
          </div>
          <div className='col-12 col-md-6 text-md-end text-start mt-2 mt-md-0'>
            <AddMenu />
          </div>
        </div>

     
        {
            allMenus.length>0?allMenus.map((menu,index) => (
                <div key={index} className="card border shadow rounded p-3 mb-3">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
            <h2 className='fs-5'>{menu.name}</h2>
            <div className='d-flex gap-3 mt-2 mt-md-0'>
             <EditMenu menu={menu}/>
              <i className="fa-solid fa-trash text-danger" role="button" onClick={() => handleDeleteMenu(menu?._id)}></i>
            </div>
          </div>

          <p className='mt-2'>{menu.descrption}</p>

          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center">
            <p className='mb-2 mb-sm-0'>2 items</p>
            <button className='btn btn-info text-light' onClick={()=>handleView(menu?._id)}>
              <i className="fa-solid fa-eye me-2"></i>
              View
            </button>
          </div>
        </div>
            )):
            <p className='text-center text-danger'>Nothing to display</p>
        }
      </div>
    </>
  );
}

export default Dashboard;
