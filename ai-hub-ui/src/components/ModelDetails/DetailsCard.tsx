import React from 'react';
import { DetailsCardProps } from '../../utils/interface';

const DetailsCard: React.FC<DetailsCardProps> = ({
  title,
  children,
  titleClass = '',
  className = '',
}) => {
  return (
    <div className={` mdl-details-card ${className}`}>
      {title && <h3 className={`mdl-details-card-title ${titleClass}`}>{title}</h3>}
      {children}
    </div>
  );
};

export default DetailsCard;
