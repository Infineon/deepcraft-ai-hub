interface SpinnerProps {
  styles: object;
}
const Spinner: React.FC<SpinnerProps> = ({ styles }) => {
  return (
    <div className="spinner-container" style={{ ...styles }}>
      <div className="spinner" />
    </div>
  );
};

export default Spinner;
