import React from "react";
const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isHomeActive, setHomeActive] = useState(false); // "Home" active state

   const points = [
    { name: 'Point 1', id: 'point1' },
    { name: 'Point 2', id: 'point2' },
    { name: 'Point 3', id: 'point3' },
    { name: 'Point 4', id: 'point4' },
  ];

  // Function to handle click on "Home"
  const handleHomeClick = () => {
    setHomeActive(true);
    setDropdownOpen(true);
  };

  // Function to handle click outside or reset
  const handleClickOutside = () => {
    setHomeActive(false);
    setDropdownOpen(false);
  };
return(
{/*home*/}
         <div style={{ position: 'relative'; display: 'inline-block'}}
      onClick={handleClickOutside}  // click outside to reset
    >
      {/* Home Button */}
      <div
        onMouseEnter={() => {
          if (!isHomeActive) {
            setDropdownOpen(true);
          }
        }}
        onMouseLeave={() => {
          if (!isHomeActive) {
            setDropdownOpen(false);
          }
        }}
        onClick={(e) => {
          e.stopPropagation(); // prevent event bubbling
          handleHomeClick();
        }}
        style={{
          fontSize:'21px';
          padding: '10px 10px';
          backgroundColor: (isHomeActive || isDropdownOpen) ? 'blue' : 'white'; // blue if active or dropdown open
          color: (isHomeActive || isDropdownOpen) ? 'white' : 'black';
          borderRadius: '4px';
          cursor: 'pointer';
          transition: 'background-color 0.3s';
        }}
      >
        Home
     </div>
      {/* Dropdown List */}
      {isDropdownOpen && (
        <div
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => {
            if (!isHomeActive) {
              setDropdownOpen(false);
            }
          }}
          style={{
            position: 'absolute',
            top: '90%',
            fontSize:'21px',
            left: 0,
            backgroundColor: 'white',
            border: '1px solid #ccc',
            borderRadius: '4px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            minWidth: '150px',
            zIndex: 999,
          }}
        >
          {points.map((point) => (
            <div
              key={point.id}
              style={{
                padding: '10px 20px',
                cursor: 'pointer',
                backgroundColor: 'white',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#007bff';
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
)

    export default home;