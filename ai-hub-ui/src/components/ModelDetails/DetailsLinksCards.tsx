import GithubIcon from '../../assets/github.svg';
import ChainIcon from '../../assets/chain_link.svg';
import HyperLinlIcon from '../../assets/hyper_link.svg';
import { DetailsLinksCardsProps } from '../../utils/interface';

const DetailsLinksCards: React.FC<DetailsLinksCardsProps> = ({
  data,
  heading,
  subheading,
  link_description,
}) => {
  return (
    <div className="mdl-details-links-card-container">
      <div className="mdl-details-links-description-container">
        <div
          style={{
            background: '#f3f4f6',
            height: '50px',
            width: '50px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <img src={data?.label === 'GitHub' ? GithubIcon : ChainIcon} alt={data?.label} />
        </div>

        <div className="mld-details-links-card-description">
          <span className="mdl-details-links-label">{heading}</span>
          <p style={{ fontSize: '0.9rem' }}>{subheading}</p>
        </div>
      </div>

      <a className="mdl-links-btn" href={data?.url} target="_blank" rel="noopener noreferrer">
        {' '}
        <img src={HyperLinlIcon} alt="link" />
        {link_description}
      </a>
    </div>
  );
};
export default DetailsLinksCards;
