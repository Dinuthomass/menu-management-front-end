
import React, { useEffect, useState } from 'react'
import image1 from '../assets/images/img1.jpg'
import image2 from '../assets/images/img2.png'
import background from '../assets/images/background.png'
import image3 from '../assets/images/img3.png'
import image4 from '../assets/images/img4.png'
import image5 from '../assets/images/img5.png'
import image6 from '../assets/images/img6.png'
import Footer from '../Components/Footer'
import '../Pages/Menu.css'
import Header from '../Components/Header'
import { getAllMenusAPI } from '../service/allAPIS'

function Home() {
    const [allMenus, setAllMenus] = useState([]);
    const [selectedMenu, setSelectedMenu] = useState(null);

    const fetchAllMenus = async() => {
        try{
            const result = await getAllMenusAPI();
            if(result.status === 200){
                setAllMenus(result.data);
            } else{
                setAllMenus([]);
            }
        }catch(err){
            console.log("Error occured while fetching menus",err);
            
        }
    }

    useEffect(() => {
        fetchAllMenus();
    },[])
    
  return (
    <>
    <Header/>
          <div className="hero-section d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        backgroundImage: `url(${image1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '400px',
        color: 'white',
      }}
    >
      <h1 className='text-light fw-bold'>MENU</h1>
      <p className='text-light fw-light'>
        Please take a look at our menu featuring food, drinks, and brunch.If you'd like to <br></br>place an order, use the "Order Online" button located below the menu.
      </p>
    </div>
     <div className="hero-section d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        backgroundImage: `url(${image2})`,
        backgroundSize: 'fit',
        backgroundPosition: 'center',
        height: '80px',
        color: 'white',
      }}
    >
      <div className="d-flex flex-row justify-content-center align-items-center">
       
       {
            allMenus.length > 0 ? allMenus.map((menu, index) => (
                <div key={index} className="border me-2">
                <button className="btn"
                    style={{
                    backgroundColor: selectedMenu?._id === menu._id ? 'rgb(201, 136, 17)' : 'black',
                    color: selectedMenu?._id === menu._id ? 'black' : 'white',
                    }}
                    onClick={() => setSelectedMenu(menu)}
                >
                     {menu.name.toUpperCase()}
                </button>
                </div>
            )) : (
                <div>
                <p className='text-danger'>Nothing to display</p>
                </div>
            )
        }

      </div>
    </div>
    <div className="hero-section d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        // backgroundImage: `url(${background})`,
        backgroundColor: 'black',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: 'auto',
        color: 'white',
      }}
    >
      <div className="border border-warning p-4 mt-5 menu-container w-75" style={{ position: 'relative', overflow: 'hidden', padding: '60px 40px 40px 40px' }}>
        <div 
          className="corner-image corner-top-left"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '150px',
            height: '150px',
            backgroundImage: `url(${image3})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            clipPath: 'polygon(0 0, 100% 0, 0 100%)',
            zIndex: 1
          }}
        ></div>
        
        <div 
          className="corner-image corner-top-right"
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '150px',
            height: '150px',
            backgroundImage: `url(${image4})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
            zIndex: 1
          }}
        ></div>
        
        
        <div 
          className="corner-image corner-bottom-left"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '150px',
            height: '150px',
            backgroundImage: `url(${image5})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            clipPath: 'polygon(0 0, 100% 100%, 0 100%)',
            zIndex: 1
          }}
        ></div>
        
        <div style={{ position: 'relative', zIndex: 2 }}>
          <h1 className='fw-bold mb-5'>APPETIZERS</h1>
         {selectedMenu && selectedMenu.items && selectedMenu.items.length > 0 ? (
            <div className="row">
                {selectedMenu.items.map((item, index) => (
                <div key={item._id} className="col-md-6 mb-4">
                    <h5>{item.name} .......... ${item.price}</h5>
                    <p className="fw-light">{item.descrption}</p>
                </div>
                ))}
            </div>
            ) : (
            <p className="text-light">Please select a menu to view items.</p>
            )}

         <div>
          <div className="container mt-5">
            <div className="row justify-content-center">
              <div
                className="col-12 col-md-8 col-lg-6 d-flex flex-column justify-content-center align-items-center p-4"
                style={{
                  border: '2px dotted white',
                  position: 'relative',
                }}
              >
               
                <div
                  style={{
                    position: 'absolute',
                    top: '-40px',
                    right: '-20px',
                    width: '60px',
                    height: '60px',
                    backgroundImage: `url(${image6})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    zIndex: 3,
                  }}
                ></div>
                <h2 className="fw-bold text-center">SALADS</h2>
                <p className="text-light text-center" style={{ color: '#d3d3d3' }}>
                  option to add protein
                </p>
                <div className="row w-100">
                  <div className="col-12 col-sm-6">
                    <p className="fw-bold text-center text-sm-start">khxdvfugdu..........$50</p>
                  </div>
                  <div className="col-12 col-sm-6">
                    <p className="fw-bold text-center text-sm-start">khxdvfugdu..........$50</p>
                  </div>
                </div>
              </div>
            </div>
          </div>


         </div>
        </div>
      </div>
    </div>
    <Footer/>

    </>
  )
}

export default Home

