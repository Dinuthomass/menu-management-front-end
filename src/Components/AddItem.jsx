
import React, { useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { addItemAPI } from '../service/allAPIS';
import { addItemResponseContext } from '../ContextAPI/ContextShare';

function AddItem({menuId}) {
      const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [itemData, setItemData] = useState({
    name:"",descrption:"",price:""
  })

  const {addItemResponse, setAddItemResponse} = useContext(addItemResponseContext)
  

  const handleAddItem =  async(e) => {
    e.preventDefault();
    const {name,descrption,price} = itemData;
    if(!name || !descrption || !price) {
        alert("fill all the fields")
    } else {
        try{
            const result = await addItemAPI(menuId,itemData);
            if(result.status === 200) {
                alert("Item added successfully");
                handleClose()
                setItemData({name:"",descrption:"",price:""});
                setAddItemResponse(result.data)
            }else {
                alert(result.response.data.message)
            }
            
        } catch(err){
            alert("error occured while adding item",err)
        }
    }

  }


  return (
    <>
      <button className='btn btn-success text-light' onClick={handleShow}> <i class="fa-solid fa-plus"></i> Create Item</button>

       <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Create New Item</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Item Name </Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g., Apple Juice"
                autoFocus
                onChange={(e) => setItemData({...itemData,name:e.target.value})}
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder='breif description of the item'  onChange={(e) => setItemData({...itemData,descrption:e.target.value})}/>
            </Form.Group>
              <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Price ($) </Form.Label>
              <Form.Control
                type="number"
                placeholder="0.00"
                autoFocus
                onChange={(e) => setItemData({...itemData,price:e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleAddItem}>
           Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default AddItem

