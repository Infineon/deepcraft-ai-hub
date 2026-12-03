import React from 'react';
import DetailsCard from './DetailsCard';
import { DetailsMetaDataProps } from '../../utils/interface';

const DetailsMetaData: React.FC<DetailsMetaDataProps> = ({ metaData }) => {
  return (
    <DetailsCard title="MetaData">
      <div>
        {Object.entries(metaData).map(([key, value]) => (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '5px',
            }}
            key={key}
          >
            <p>{key}:</p>
            <p>
              <span>{value}</span>
            </p>
          </div>
        ))}
      </div>
    </DetailsCard>
  );
};

export default DetailsMetaData;
