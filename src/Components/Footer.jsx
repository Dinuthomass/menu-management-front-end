import React from 'react'
import logo from '../assets/images/logo.png'

function Footer() {
  return (
    <>
      <div className='footer d-flex flex-wrap justify-content-around align-items-center py-5 gap-5' style={{backgroundColor: 'black', height: 'auto'}}>
        <div className="rounded px-4 py-2" style={{border : '1px solid #C5A059'}}>
            <h6 style={{color: '#C5A059'}}>CONTACT WITH US</h6>
                <div className="d-flex flex-column align-items-center">
                <div className="d-flex align-items-center mb-2">
                    <i className="fa-solid fa-tty" style={{ color: '#C5A059', marginRight: '8px', fontSize: '12px' }}></i><span style={{ color: '#d3d3d3',fontSize: '12px' }}>+91 1234567890</span>
                </div>
                <div className="d-flex align-items-center">
                    <i className="fa-solid fa-envelope" style={{ color: '#C5A059', marginRight: '8px', fontSize: '12px' }}></i><span style={{ color: '#d3d3d3',fontSize: '12px' }}>info@gmail.com</span>
                </div>
                </div>

        </div>
        <div className="rounded px-4 py-2 d-flex flex-column align-items-center" style={{ border: '1px solid #C5A059' }}>
            <img src={logo} className="corner-image mb-2" width="30px" height="30px" alt="" />
            
            <h6 className="fw-bold text-light">DEEP NET SOFT</h6>
            
            <div className="d-flex align-items-center gap-2">
                <i className="fa-brands fa-facebook"></i>
                <i className="fa-brands fa-instagram"></i>
                <i className="fa-brands fa-twitter"></i>
                <i className="fa-brands fa-linkedin"></i>
            </div>
        </div>

        <div className="rounded px-4 py-2" style={{border : '1px solid #C5A059'}}>
            <h6 style={{color: '#C5A059'}} className='text-center'>FIND US</h6>
                <div className="d-flex flex-column align-items-center">
                <div className="d-flex align-items-center mb-2">
                    <i className="fa-solid fa-location-dot" style={{ color: '#C5A059', marginRight: '8px', fontSize: '12px' }}></i><span style={{ color: '#d3d3d3',fontSize: '12px' }}>First floor, Geo infopark</span>
                </div>
                <div className="d-flex align-items-center">
                    <span style={{ color: '#d3d3d3',fontSize: '12px',marginLeft: '20px' }}> Infopark EXPY, Kakkanad</span>
                </div>
                </div>

        </div>
      </div>
      <div className='d-flex flex-wrap justify-content-around align-items-center py-1 bg-dark text-secondary'>
        <p>© 2025 Deepnetsoft Solutions. All rights reserved.</p>
        <div className='d-flex gap-3'>
               <p>Terms & Conditions</p>
            <p>Privacy Policy</p>
        </div>
      </div>
    </>
  )
}

export default Footer
