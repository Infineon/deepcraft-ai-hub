import React, { useState } from 'react';
import FilterIcon from '../../assets/filter.svg';

const ModelContentHeader: React.FC = () => {
  const [showFilter, setShowFilter] = useState<boolean>(true);

  const handleToggle = () => {
    document.getElementById('mdl-list-filters')?.classList.toggle('hidden');
    setShowFilter((prev) => !prev);
  };
  return (
    <div className="mdl-content-header">
      <div className="flex-between">
        <h4 className="mdl-content-title">Discover AI solutions and accelerate your development</h4>
        <div>
          <button className="mdl-filter-toggle-btn" onClick={handleToggle}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              {' '}
              <img src={FilterIcon} alt="" /> <p>{showFilter ? 'Hide ' : 'Show '} Filter</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModelContentHeader;
