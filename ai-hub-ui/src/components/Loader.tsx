interface LoaderProps {
  message: string;
}

//react functional compoent for loader used in suspense fall backs and other are where page load time is long
const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="loaderContainer">
      <p className="loaderContent">{message}</p>
    </div>
  );
};

export default Loader;
