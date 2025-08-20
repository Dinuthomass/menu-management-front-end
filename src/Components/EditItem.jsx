

import React, { useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { editItemAPI } from '../service/allAPIS';
import { editItemResponseContext } from '../ContextAPI/ContextShare';

function EditItem({menuId,item}) {
      const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [itemData,setItemData] = useState({
    name:item?.name,descrption:item?.descrption,price:item?.price
  })
  const {editItemResponse, setEditItemResponse} = useContext(editItemResponseContext)

  const handleEditItem = async (e) => {
    e.preventDefault();
    const {name,descrption,price} = itemData;
    if(!name || !descrption || !price){
        alert("Please fill all the fields")
    } else {
        try{
            const result =  await editItemAPI(menuId,item._id,itemData);
            if(result.status === 200){
                alert("Item edited successfully");
                handleClose();
                setItemData({name:"",descrption:"",price:""});
                setEditItemResponse(result.data);
            }else {
                alert(result.response.data.message);
                setItemData({name:item?.name,descrption:item?.descrption,price:item?.price});
            }
        } catch(err){
            console.log("Error occured while editing item",err);
            
        }
    }
  }


  
  return (
    <>
      <i className="fa-solid fa-pen-to-square text-primary" role="button"  onClick={handleShow}></i>

       <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Item</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Item Name </Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g., Apple Juice"
                autoFocus
                value={itemData.name}
                onChange={(e) => setItemData({...itemData,name:e.target.value})}
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder='breif description of the item' value={itemData.descrption} onChange={(e) => setItemData({...itemData,descrption:e.target.value})} />
            </Form.Group>
              <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Price ($) </Form.Label>
              <Form.Control
                type="number"
                placeholder="0.00"
                autoFocus
                value={itemData.price}
                onChange={(e) => setItemData({...itemData,price:e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleEditItem}>
           Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default EditItem

