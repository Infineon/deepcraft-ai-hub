import React from 'react';
import DetailsCard from './DetailsCard';
import Badge from './Badge';
import { DetailsParameterProps } from '../../utils/interface';

//component to display the pareters like devices, kits, usecases etc in model details page
const DetailsParameter: React.FC<DetailsParameterProps> = ({ title, items }) => {
  return (
    <DetailsCard title={title} titleClass={'mdl-details-card-title-parameters'}>
      {items.map((item) => (
        <Badge key={item} name={item} />
      ))}
    </DetailsCard>
  );
};

export default DetailsParameter;
