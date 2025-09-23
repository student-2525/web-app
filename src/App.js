import React, { useState} from 'react';
import "./App.css";
import email_icon from "./email.png";
import phone_icon from "./phone.png";
import login_icon from "./login.png";
import support_icon from "./support.png";
import hoxia_icon from "./hoxia.png";
import us_icon from "./us.png";
import search_icon from "./search.png";
import shop_icon from "./shop.png";
import personimage from "./person.png";
import german_icon from "./assets/german.png";
import italian_icon from "./assets/italian.png";
import russian_icon from "./assets/russian.png";
import spanish_icon from "./assets/spanish.png";



const App = () => {
  const [activeSection, setActiveSection] = useState(' ');
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCart, setShowCart] = useState(false);
  const profitPercent = 84; // Profit percentage
   
  const [isHomeActive, setHomeActive] = useState(false); // "Home" active state
   const [isHostingActive, setHostingActive] = useState(false);
   const [isDropdownOpen, setDropdownOpen] = useState(false);
   const [hoveringDropdown, setHoveringDropdown] = useState(null);
   const [isOpen, setIsOpen] = useState(false);
   const [activeMenu, setActiveMenu] = useState(null);
   const [hoveredMenu, setHoveredMenu] = useState(null); 
   const [isHoveringPages, setIsHoveringPages] = useState(false); 
   const [isAboutUsActive, setAboutUsActive] = useState(false);
   const [isContactActive, setContactActive] = useState(false);
   
   const pointsHome = [
    { name: 'Hero One', id: 'Hero One' },
    { name: 'Hero Two', id: 'Hero Two' },
    { name: 'Hero Three', id: 'Hero Three' },
    { name: 'Hero Four', id: 'Hero Four' },
  ];

  const pointsHosting = [
  { name: 'Shared Hosting', id: 'SharedHosting' },
  { name: 'VPS Hosting', id: 'VPSHosting' },
  { name: 'Dedicated Server', id: 'DedicatedServer' },
  { name: 'Cloud Hosting', id: 'CloudHosting' },
];

const pointsDomain = [
  { name: 'Domain Detail', id: 'DomainDetail' },
  { name: 'Cart', id: 'Cart' },
  { name: 'Checkout', id: 'Checkout' },
  { name: 'Account', id: 'Account' },
];

const pagesPoints = [
  { name: 'Helpcenter', id: 'Helpcenter' },
  { name: 'Blog', id: 'Blog' },
  { name: 'Auth Pages', id: 'AuthPages' },
  { name: 'Utility', id: 'Utility' },
  { name: 'Special', id: 'Special' },
];
    
  

const handleReset = () => {
    setActiveSection('');
    setDropdownOpen(false);
    setHoveringDropdown(null);
  };
  
   const handleHomeClick = () => {
    setHomeActive(true);
    setHostingActive(false);
    setDropdownOpen(true);
    setHoveringDropdown('home');
  };
  const handleAboutUsClick = () => {
    setActiveSection('aboutUs');
    setAboutUsActive(true);
  };

  // Handle click on "Hosting" button
  const handleHostingClick = () => {
    setHostingActive(true);
    setHomeActive(false);
    setDropdownOpen(true);
    setHoveringDropdown('hosting');
  };

  const handleDomainClick = () => {
    setActiveSection('domain');
    setDropdownOpen(true);
    setHoveringDropdown('domain');
  };

  const handleMenuClick = (menu) => {
    if (activeMenu === menu) {
      setActiveMenu(null); // toggle off if already active
    } else {
      setActiveMenu(menu);
    }
  };

  const handleContactClick = () => {
    setActiveSection('contact');
    setContactActive(true);
  };

  // Reset all on click outside
  const handleClickOutside = () => {
    setHomeActive(false);
    setHostingActive(false);
    setDropdownOpen(false);
    setHoveringDropdown(null);
  };


const toggleDropdown = () => {
    setIsOpen(!isOpen);}

    const handleMouseLeave = () => {
    setIsOpen(false);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home />;
      case 'about':
        return <About Us/>;
      case 'hosting':
        return <Hosting />;
      case 'domain':
        return <Domain />;
      case 'pages':
        return <Pages />;
      case 'contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
   
    <div>
      {/* Header */}
      <div className="header-top">
        <div>
           <div className="phone">
                    <img src={phone_icon} alt=""/>
                    <p>+152 534-468-854</p>
                </div>
           &nbsp;&nbsp; | &nbsp;&nbsp;
           <div className="email">
                    <img src={email_icon} alt=""/>
                    <p>contact@example.com</p>
                </div>
        </div>
        <div>
         <img src={login_icon} alt=''/> 
         <button>Login</button>
          <img src={support_icon} alt=''/>
          <button>Support</button>
         </div>
          </div>

      {/* Navigation Menu */}
      <div className="navbar">
        <div className="hoxia">
         <img src={hoxia_icon} alt=''  style={{ width: '24px', height: 'auto' }}/>
         <b>Hoxia</b>
        </div>

        <div className="nav-links" style={{ display: 'flex', gap: '20px' }}>
      {/* Home Button */}
      <div
        style={{ position: 'relative', display: 'inline-block' }}
        onClick={handleClickOutside} // click outside to reset
      >
        <button
          onMouseEnter={() => {
            if (!isHomeActive) {
              setDropdownOpen(true);
              setHoveringDropdown('home');
            }
          }}
          onMouseLeave={() => {
            if (hoveringDropdown !== 'home') {
              setDropdownOpen(false);
            }
          }}
          onClick={(e) => {
            setActiveSection('home');
            e.stopPropagation();
            handleHomeClick();
          }}
          style={{
            fontSize: '18px',
            padding: '10px 10px',
            color: (isHomeActive || (hoveringDropdown === 'home' && isDropdownOpen)) ? '#00aaff' : 'black',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
          }}
        >
          Home▾
        </button>
        {/* Home Dropdown */}
        {isDropdownOpen && hoveringDropdown === 'home' && (
          <div
            onMouseEnter={() => {
              setDropdownOpen(true);
              setHoveringDropdown('home');
            }}
            onMouseLeave={() => {
              setDropdownOpen(false);
              setHoveringDropdown(null);
            }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              backgroundColor: 'white',
              border: '1px solid #ccc',
              borderRadius: '4px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              minWidth: '150px',
              zIndex: 999,
            }}
          >
            {pointsHome.map((point) => (
              <div
                key={point.id}
                style={{
                  padding: '10px',
                  cursor: 'pointer',
                  backgroundColor: 'white',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#00aaff';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = 'black';
                }}
              >
                {point.name}
              </div>
            ))}
          </div>
        )}
      </div>

      
    

{/*About us*/}
         <div
        style={{ position: 'relative', display: 'inline-block' }}
        onClick={handleClickOutside}
      >
        <button
          onMouseEnter={() => {
            if (!isAboutUsActive) {
              setDropdownOpen(true);
              setHoveringDropdown('aboutUs');
            }
          }}
          onMouseLeave={() => {
            if (hoveringDropdown !== 'aboutUs') {
              setDropdownOpen(false);
            }
          }}
          onClick={(e) => {
            setActiveSection('aboutUs');
            e.stopPropagation();
            handleAboutUsClick();
          }}
          style={{
            fontSize: '18px',
            padding: '10px 10px',
            color:
              isAboutUsActive ||
              (hoveringDropdown === 'aboutUs' && isDropdownOpen)
                ? '#00aaff'
                : 'black',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
          }}
        >
          About Us
        </button>
        
      </div>


{/* Hosting Button */}
      <div
        style={{ position: 'relative', display: 'inline-block' }}
        onClick={handleClickOutside}
      >
        <button
          onMouseEnter={() => {
            if (!isHostingActive) {
              setDropdownOpen(true);
              setHoveringDropdown('hosting');
            }
          }}
          onMouseLeave={() => {
            if (hoveringDropdown !== 'hosting') {
              setDropdownOpen(false);
            }
          }}
          onClick={(e) => {
            setActiveSection('hosting');
            e.stopPropagation();
            handleHostingClick();
          }}
          style={{
            fontSize: '18px',
            padding: '10px 10px',
            color: (isHostingActive || (hoveringDropdown === 'hosting' && isDropdownOpen)) ? '#00aaff' : 'black',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
          }}
        >
          Hosting▾
        </button>
        {/* Hosting Dropdown */}
        {isDropdownOpen && hoveringDropdown === 'hosting' && (
          <div
            onMouseEnter={() => {
              setDropdownOpen(true);
              setHoveringDropdown('hosting');
            }}
            onMouseLeave={() => {
              setDropdownOpen(false);
              setHoveringDropdown(null);
            }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              backgroundColor: 'white',
              border: '1px solid #ccc',
              borderRadius: '4px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              minWidth: '150px',
              zIndex: 999,
            }}
          >
            {pointsHosting.map((point) => (
              <div
                key={point.id}
                style={{
                  padding: '10px',
                  cursor: 'pointer',
                  backgroundColor: 'white',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#00aaff';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = 'black';
                }}
              >
                {point.name}
              </div>
            ))}
          </div>
        )}
      </div>
      
      


          {/* Domain Button */}
      <div
        style={{ position: 'relative', display:'inline-block' }}
        onClick={handleReset}
      >
        <button
          onMouseEnter={() => {
            if (hoveringDropdown !== 'domain') {
              setDropdownOpen(true);
              setHoveringDropdown('domain');
            }
          }}
          onMouseLeave={() => {
            if (hoveringDropdown !== 'domain') {
              setDropdownOpen(false);
            }
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleDomainClick();
          }}
          style={{
            fontSize: '18px',
            padding: '10px 10px',
            color: (activeSection === 'domain' || hoveringDropdown === 'domain') ? '#00aaff' : 'black',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
          
          }}
        >
          Domain▾
          
        </button>
        {/* Domain Dropdown */}
        {isDropdownOpen && hoveringDropdown === 'domain' && (
          <div
            onMouseEnter={() => {
              setDropdownOpen(true);
              setHoveringDropdown('domain');
            }}
            onMouseLeave={() => {
              setDropdownOpen(false);
              setHoveringDropdown(null);
            }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              backgroundColor: 'white',
              border: '1px solid #ccc',
              borderRadius: '4px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              minWidth: '150px',
              zIndex: 999,
            }}
          >
            {pointsDomain.map((point) => (
              <div
                key={point.id}
                style={{
                  padding: '10px',
                  cursor: 'pointer',
                  backgroundColor:'white'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#00aaff';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = 'black';
                }}
              >
                {point.name}
              </div>
            ))}
          </div>
        )}
      </div>


          {/* Pages */}
      <div style={{position: 'relative' , display:'inline-block'}}
         onMouseEnter={() => {
          setHoveredMenu('pages');
          setIsHoveringPages(true);
        }}
        onMouseLeave={() => {
          setHoveredMenu(null);
          setIsHoveringPages(false);
        }}
        >
        <button
          onClick={() => handleMenuClick('pages')}
            style={{
            fontSize: '18px',
            padding:'10px 10px',
            cursor: 'pointer',
            color: isHoveringPages ? '#00aaff' : 'black', // change color on hover
            borderRadius:'4px',
            transition:'background-color 0.3s'
          }}
        >
          Pages▾
        </button>
        {/* Dropdown for Pages */}
       {hoveredMenu === 'pages' && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              backgroundColor: 'white',
              border: '1px solid #ccc',
              borderRadius:'4px',
              minWidth: '150px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              zIndex: 999,
            }}
          >
           {pagesPoints.map((point) => (
              <div
                key={point.id}
                style={{
                  padding: '10px',
                  cursor: 'pointer',
                  backgroundColor:'white'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#00aaff';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = 'black';
                }}
              >
                {point.name}
              </div>
            ))}
          </div>
        )}
      </div>
      
        
           
       
         {/*contact*/}
         <div
        style={{ position: 'relative', display: 'inline-block' }}
        onClick={handleClickOutside}
      >
        <button
          onMouseEnter={() => {
            if (!isContactActive) {
              setDropdownOpen(true);
              setHoveringDropdown('contact');
            }
          }}
          onMouseLeave={() => {
            if (hoveringDropdown !== 'contact') {
              setDropdownOpen(false);
            }
          }}
          onClick={(e) => {
            setActiveSection('contact');
            e.stopPropagation();
            handleContactClick();
          }}
          style={{
            fontSize: '18px',
            padding: '10px 10px',
            color:
              isContactActive ||
              (hoveringDropdown === 'contact' && isDropdownOpen)
                ? '#00aaff'
                : 'black',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.1s',
          }}
        >
          Contact
        </button>
        </div>
           
        </div>

        <div className="icons">
       <button  onClick={() => setShowSearch(!showSearch)} 
       style={{
       background: '#00aaff',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,
        
      }}>
          <img src={search_icon} alt='Search'  style={{ width: '19px', height: 'auto' }}/>
          </button>
         {/* Search Input */}
          {showSearch && (
            <input
              type="text"
              placeholder="Search...        🔍"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                position:'absolute',
                top:'120px',
                width: '100px',
                padding: '6px 10px',
                borderRadius: '4px',
                border: '1px solid #ccc',
                outline: 'none',
                marginLeft:'-80px',
              
              }}
            />
         
          )}
          
        {/*us icon*/}
         <div style={{ position: 'relative', display: 'inline-block' }}
         onMouseLeave={handleMouseLeave}
         >
          <button
        onClick={toggleDropdown}
        style={{
          background: '#00aaff',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,
        }}
        
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <img src={us_icon} alt=''  style={{ width: '25px', height: '25px' }} />
        </button>
        {/* Dropdown menu */}
      {isOpen && (
        <ul
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            backgroundColor: '#fff',
            listStyle: 'none',
            padding: '10px',
            margin: 0,
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            minWidth: '120px',
            zIndex: 1000,
          }}
        >
         {/* Items with hover effect */}
          <li
            style={{ padding: '8px 12px', cursor: 'pointer',display: 'flex', alignItems: 'center' }}
            onMouseEnter={(e) => (e.target.style.color = '#00aaff')}
            onMouseLeave={(e) => (e.target.style.color = 'black')}
          >
            <img src={german_icon} alt="German Icon" style={{ width: '20px', marginRight: '8px' }} />
            German
          </li>
          <li
            style={{ padding: '8px 12px', cursor: 'pointer',display: 'flex', alignItems: 'center' }}
            onMouseEnter={(e) => (e.target.style.color = '#00aaff')}
            onMouseLeave={(e) => (e.target.style.color = 'black')}
          >
            <img src={italian_icon} alt="Italian Icon" style={{ width: '20px', marginRight: '8px' }} />
            Italian
          </li>
          <li
            style={{ padding: '8px 12px', cursor: 'pointer',display: 'flex', alignItems: 'center' }}
            onMouseEnter={(e) => (e.target.style.color = '#00aaff')}
            onMouseLeave={(e) => (e.target.style.color = 'black')}
          >
            <img src={russian_icon} alt="Italian Icon" style={{ width: '20px', marginRight: '8px' }} />
            Russian
          </li>
          <li
            style={{ padding: '8px 12px', cursor: 'pointer',display: 'flex', alignItems: 'center' }}
            onMouseEnter={(e) => (e.target.style.color = '#00aaff')}
            onMouseLeave={(e) => (e.target.style.color = 'black')}
          >
            <img src={spanish_icon} alt="Italian Icon" style={{ width: '20px', marginRight: '8px' }} />
            Spanish
          </li>
        </ul>
      )}
    </div>
    
    
         {/* Shop Icon */}
      <button
        onClick={() => setShowCart(!showCart)}
        style={{
          background: '#00aaff',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,
        }}
      >
            <img src={shop_icon} alt='' style={{ width: '18px', height: 'auto' }}/></button>
            {showCart && (
    <div style={{
      position: 'absolute',
      top:'110px',
      right: 0,
      background: '#fff',
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '10px',
      width: '200px',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
    }}
    onMouseLeave={() => setShowCart(false)}
    >
      <p><b>hoxia.com &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        &nbsp;&nbsp;&nbsp;&nbsp; $12</b> $12 </p>
      <hr />
      <b>Total($):&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; $12</b>
      <button style={{ marginRight: '5px', background: '#00aaff' }}>View Cart</button>
      <button style={{ marginRight: '5px', background: '#00aaff' }}>Checkout</button><br/>
      *T&C Apply
    </div>
  )}
        </div>
      </div>

          {/*person image*/}
       <div>
      <img src={personimage} alt="" style={{width:"800", height:"650px", float:'right' }} />
      {/* Revenue */}
        <div
          style={{
            position: 'absolute',
            top: '400px', 
            right: '30px', 
            backgroundColor: 'white',
            padding: '15px',
            borderRadius: '8px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
            width: '150px',
            height:'70px',
            fontFamily: 'Arial, sans-serif',
          }}
        >
          <h4 style={{ margin: 0, fontSize: '18px' }}>Revenue</h4>
          <p style={{ color:'gray', margin: '14px 0 8px' }}>Profit:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {profitPercent}%</p>
          {/* Progress bar */}
          <div style={{ backgroundColor: '#e0e0e0', borderRadius: '10px', height: '6px', width: '100%' }}>
            <div
              style={{
                height: '6px',
                width: `${profitPercent}%`,
                backgroundColor: '#00aaff',
                borderRadius: '10px'
              }}
            ></div>
          </div>
        </div>
      </div>
{/*revanue end*/}
      
      
      {/* Render selected section */}
      <div className="section-container">
        {renderSection()}
      </div>
    </div>
  );
};


const Home = () => (
  <div className="home-section">
    <h1>Fastest <span>Performance</span> <br/> and <span>Best</span> Web Hosting</h1>
    <p>Create, collaborate, and turn your ideas into incredible products<br/> with the definitive platform for digital design.</p>
    
    {/* button and offer */}
    <div className="butoff">
    <button className="get-started">Get Started</button>
    <div className="offers">50% OFF</div>
  </div>
  </div>
);

const About = () => (
  <div className="section">
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
    <h1 style={{ fontSize: '50px', fontWeight: 'bold' }}>About Us</h1>
  </div>
  </div>
);

const Hosting = () => (
  <div className="section">
    <h1>Hosting</h1>
  </div>
);

const Domain = () => (
  <div className="section">
    <h1>Domain</h1>
  </div>
);

const Pages = () => (
  <div className="section">
    <h1>Pages</h1>
  </div>
);

const Contact = () => (
  <div className="section">
    <h1>Contact Us</h1>
    <p>Hoxia</p>
  </div>
);


export default App;