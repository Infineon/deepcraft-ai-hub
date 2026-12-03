import sampImg from '../../assets/Obstacle-detection.webp';
import { DetailsOverviewProps } from '../../utils/interface';
import Badge from './Badge';

//component to display the overview section in model details page
const DetailsOverview: React.FC<DetailsOverviewProps> = ({
  title,
  type,
  title_description,
  className = '',
  customer,
  customerRedirectUrl,
  image,
}) => {
  return (
    <div className="mdl-details-card" style={{ padding: '0px' }}>
      <div className={`mdl-detail-overview ${className}`}>
        <div className="mdl-deatils-overview-content">
          {title && (
            <h2 style={{ color: '#0a0a0a', marginBottom: '1rem', fontSize: '1.65rem' }}>{title}</h2>
          )}

          <div className="mdl-details-overview-type">
            <Badge name={type} className="mdl-type" />
            {customer && (
              <div className="mdl-customer">
                <span className="mdl-type-poweredby">{`Powered By `}</span>
                <img
                  src={customer}
                  alt={'customer_image'}
                  style={{ height: '36px', objectFit: 'contain' }}
                  onClick={(event) => {
                    event.stopPropagation();
                    window.open(`${customerRedirectUrl}`, '_blank', 'noopener');
                  }}
                />
              </div>
            )}
          </div>
          <p className="mdl-details-card-description">{title_description}</p>
        </div>
        <div className="mdl-details-overview-img">
          <img src={(image as string) || sampImg} alt="model image" />
        </div>
      </div>
    </div>
  );
};

export default DetailsOverview;
