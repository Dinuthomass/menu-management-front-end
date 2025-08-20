
import React, { useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { editMenuAPI } from '../service/allAPIS';
import { editMenuResponseContext } from '../ContextAPI/ContextShare';


function EditMenu({menu}) {
      const [show, setShow] = useState(false);
      const [menuData,setMenuData] = useState({
        id:menu?._id,
        name:menu?.name,
        descrption:menu?.descrption
      });

      const {editMenuResponse, setEditMenuResponse} = useContext(editMenuResponseContext)

  const handleClose = () => setShow(false);
  const handleShow = () => {setShow(true)};

  const handleSave = async (e) => {
    e.preventDefault();
    const {name ,descrption } = menuData;
    if(!name || !descrption) {
        alert("fill all the fields")
    } else {
        const result = await editMenuAPI(menuData);
        if(result.status === 200) {
            alert("Menu edited successfully");
            handleClose();
            setMenuData({name:"",descrption:"",id:""})
            setEditMenuResponse(result.data);
        } else {
            alert(result.response.data.message);
            setMenuData({name:menu?.name,descrption:menu?.descrption,id:menu?._id})
        }
    }
  }

  
  
  return (
    <>
     <i className="fa-solid fa-pen-to-square text-primary" role="button"  onClick={handleShow}></i>
       <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Menu</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Menu Name </Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g., Drinks, Food, Brunch"
                autoFocus
                value={menuData.name}
                onChange={(e) => setMenuData({...menuData,name:e.target.value})}
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder='breif description of the menu' value={menuData.descrption} onChange={(e) => setMenuData({...menuData,descrption:e.target.value})}/>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
           Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default EditMenu
