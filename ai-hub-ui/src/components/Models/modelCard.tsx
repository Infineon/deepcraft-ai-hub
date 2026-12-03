import React from 'react';
import { ModelCardProps } from '../../utils/interface';
import { useNavigate } from 'react-router-dom';
//react functional component which return the card to display model overview
const ModelCard: React.FC<ModelCardProps> = ({
  image,
  title,
  type,
  customer,
  customerRedirectUrl,
  description,
  domain,
}) => {
  const navigate = useNavigate();
  //navigate to model details page
  const handleShowDetails = (name: string) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    navigate(`/models/${name.replace(/[^a-zA-Z0-9_\-()\[\]{}]/g, '')}`);
  };

  return (
    <div
      className="mdl-content-card"
      onClick={() => {
        handleShowDetails(title);
      }}
      style={{
        animation: `fadeInUp 0.2s`,
      }}
    >
      <img src={`${image as string}`} alt={title} className="mdl-content-card-image" />
      <div className="mdl-content-card-body">
        <h3 className="mdl-content-card-title">{title}</h3>
        <div className="mdl-content-card-type">
          <span className={`mdl-content-tag type`}>{type}</span>
          {customer && (
            <img
              style={{
                paddingBottom: '0px',
                height: '40px',
                maxWidth: '112px',
                objectFit: 'contain',
              }}
              src={customer}
              alt={'customer_image'}
              onClick={(event) => {
                event.stopPropagation();
                window.open(`${customerRedirectUrl}`, '_blank', 'noopener');
              }}
            />
          )}
        </div>
        <p className="mdl-content-card-description">{description}</p>
        {/* Only show the "Domain:" block when the entry actually has domains */}
        {domain && domain.length > 0 && (
          <p className="mdl-content-card-domain">
            <span
              style={{
                fontWeight: 500,
                fontSize: '0.8rem',
                color: '#6b7280',
                display: 'block',
                marginBottom: '10px',
              }}
            >
              Domain:
            </span>{' '}
            {domain.map((data, index) => {
              return (
                <span key={index} className=" mdl-content-tag domain">
                  {data}
                </span>
              );
            })}
          </p>
        )}
      </div>
    </div>
  );
};

export default ModelCard;
