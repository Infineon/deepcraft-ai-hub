import React from 'react';
import { BadgeProps } from '../../utils/interface';

const Badge: React.FC<BadgeProps> = ({ name, className }) => {
  return <div className={`badge ${className}`}>{name}</div>;
};

export default Badge;
