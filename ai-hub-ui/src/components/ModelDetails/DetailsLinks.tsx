import { DetailsLink, DetailsLinksProps } from '../../utils/interface';
import DetailsCard from './DetailsCard';
import DetailsLinksCards from './DetailsLinksCards';

const DetailsLinks: React.FC<DetailsLinksProps> = ({ _title, links }) => {
  return (
    <DetailsCard className="mdl-details-links-card">
      {links ? (
        (links as DetailsLink[]).map((data, index) =>
          data?.label === 'GitHub' ? (
            <DetailsLinksCards
              key={`${data?.label}-${index}`}
              data={data}
              heading={data?.heading ? data.heading : 'Github Repository'}
              subheading={
                data?.['sub-heading']
                  ? data?.['sub-heading']
                  : 'View the complete source code and documentation'
              }
              link_description=" View Repository"
            />
          ) : (
            <DetailsLinksCards
              key={`${data?.label}-${index}`}
              data={data}
              heading={data?.heading ? data.heading : 'Explore More'}
              subheading={
                data?.['sub-heading']
                  ? data?.['sub-heading']
                  : 'Follow the link to explore further details'
              }
              link_description={data?.label}
            />
          ),
        )
      ) : (
        <p className="mdl-deatiils-card-description">
          {' '}
          Links are Currently not available. Please Stay tuned for further updates
        </p>
      )}
    </DetailsCard>
  );
};

export default DetailsLinks;
