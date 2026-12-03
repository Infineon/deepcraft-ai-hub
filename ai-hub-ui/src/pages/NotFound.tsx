import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex-center">
      <div className="notFoundContainer">
        <h1 className="notFoundHeader">404</h1>
        <p className="notFoundContent">Page Not Found</p>
        <Link className="notFoundLink" to="/">
          Go Back To Home Page
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
