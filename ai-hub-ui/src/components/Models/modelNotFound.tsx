const ModelNotFound: React.FC = () => {
  return (
    <div style={{ minHeight: '0px', minWidth: '0px' }} className="noModelsContainer">
      <p style={{ fontSize: '1rem', fontWeight: 'semibold' }} className="notFoundContent">
        No AI Hub cards found matching your criteria.
      </p>
    </div>
  );
};

export default ModelNotFound;
