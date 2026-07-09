// import "./Skeleton.css";

// const Skel = ({ className }) => (
//     <div className={`mui-skeleton rounded ${className}`} />
// );

// export default Skel; 



// Skeleton.jsx
import "./Skeleton.css";

const Skeleton = ({ className = "", variant="rounded", width, height }) => (
  <div
    className={`fk-skeleton fk-skeleton-${variant} ${className}`} 
    style={{ width, height }}
  />
);

export default Skeleton; 