import React from 'react';
import DOMPurify from 'dompurify';
import DetailsCard from './DetailsCard';

interface DetailsDescriptionProps {
  description: string;
}
const DetailsDescription: React.FC<DetailsDescriptionProps> = ({ description }) => {
  const sanitizedDescription = DOMPurify.sanitize(description);
  return (
    <DetailsCard title="Description">
      <div
        className="mdl-details-card-description"
        dangerouslySetInnerHTML={{ __html: sanitizedDescription }}
      />
    </DetailsCard>
  );
};
export default DetailsDescription;
