import React, { useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { addMenuAPI } from '../service/allAPIS';
import { addMenuResponseContext } from '../ContextAPI/ContextShare';

/**
 * A simple button component to create a new menu
 *
 * @return {object} A React element representing the button
 */
function AddMenu() {
      const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const {addMenuResponse, setAddMenuResponse} = useContext(addMenuResponseContext);

  const [menuData,setMenuData] = useState({
    name:"",descrption:""
  })

  const handleAddMenu = async(e) => {
    e.preventDefault();
    const{name,descrption} = menuData;
    if(!name || !descrption) {
      alert("fill all the fields")
    } else {
      const result = await addMenuAPI(menuData);
      
      if(result.status === 200){
        alert("Menu added successfully");
        handleClose();
        setMenuData({name:"",descrption:""})
        setAddMenuResponse(result.data);
      } else {
        alert(result.response.data);
      }
    }
  }

  return (
    <>
      <button className='btn btn-primary text-light' onClick={handleShow}> <i class="fa-solid fa-plus"></i> Create Menu</button>

       <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Create New Menu</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Menu Name </Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g., Drinks, Food, Brunch"
                autoFocus
                onChange={e=>setMenuData({...menuData,name:e.target.value})} value={menuData.name}
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder='breif description of the menu'
                 onChange={e=>setMenuData({...menuData,descrption:e.target.value})} value={menuData.descrption} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddMenu}>
           Create
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default AddMenu
