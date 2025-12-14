// import React from 'react';
// import './Card.css';

// const Card = ({ icon, title, description }) => {
//   return (
//     <div className="card">
//       <img src={icon} alt={title} />
//       <h3>{title}</h3>
//       <p>{description}</p>
//     </div>
//   );
// };

// export default Card;


import React from 'react';
import './Card.css';

const Card = ({ icon, title, description }) => {
  return (
    <div className="card">
      <img src={icon} alt={title} className="card-icon" />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default Card;
