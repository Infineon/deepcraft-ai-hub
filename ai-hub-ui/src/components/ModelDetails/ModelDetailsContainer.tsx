import { useEffect, useState } from 'react';
import { ModelDetailsContainerProps } from '../../utils/interface';
import { isValidImageName } from '../../utils/utils';
import DetailsDescription from './DetailsDescription';
import DetailsLinks from './DetailsLinks';
import DetailsMetrics from './DetailsMetrics';
import DetailsOverview from './DetailsOverview';
import DetailsVideos from './DetailsVideos';
import DetailsParameter from './DetailsParameter';
import { useNavigate } from 'react-router-dom';
import Breadcrumbs from '../Common/BreadCrumbs';
import { formatModelType } from '../../utils/modelType';
import { assetUrl } from '../../utils/assetUrl';

declare const require: any;

// Local assets context
const imagesContext = (require as any).context('../../assets', true, /\.(png|jpe?g|svg|webp)$/);

// Resolve a local bundled image (returns '' if not found)
const getImagePath = (imageId?: string | number): string => {
  if (!imageId || !isValidImageName(imageId)) return '';
  const idStr = String(imageId);
  const directKey = imagesContext.keys().find((k: string) => k.replace('./', '') === idStr);
  if (directKey) {
    try {
      return imagesContext(directKey);
    } catch { }
  }
  const base = idStr.replace(/\.(png|jpe?g|svg|webp)$/i, '');
  for (const ext of ['png', 'jpg', 'jpeg', 'svg', 'webp']) {
    const guess = `./${base}.${ext}`;
    if (imagesContext.keys().includes(guess)) {
      try {
        return imagesContext(guess);
      } catch { }
    }
  }
  return '';
};

// Bucket-relative fallback (site deployed images folder)
const bucketUrl = (id?: string | number) => (id ? assetUrl(`images/${id}`) : '');

// Unified hero image resolver: prefer main → thumbnail → bucket main → bucket thumbnail
const resolveHeroImage = (
  mainId?: string | number,
  thumbId?: string | number
): string => {
  return (
    getImagePath(mainId) ||
    getImagePath(thumbId) ||
    bucketUrl(mainId) ||
    bucketUrl(thumbId) ||
    ''
  );
};

// Brand image resolver: local first, then bucket
const resolveBrandImage = (id?: string | number): string => {
  return getImagePath(id) || bucketUrl(id) || '';
};

const ModelDetailsContainerFixed: React.FC<ModelDetailsContainerProps> = ({ modelData }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (Object.keys(modelData).length === 0) {
      navigate('/page_not_found');
    }
    setIsLoading(false);
  }, [modelData, navigate]);

  if (isLoading) return <></>;

  const breadcrumbItems = [{ name: 'Home', link: '/' }, { name: modelData?.title || 'Models' }];

  const heroImage = resolveHeroImage(
    modelData?.main_image_id,
    modelData?.thumbnail_image_id
  );
  const brandImage = resolveBrandImage(modelData?.brand_image_id);

  return (
    <div className="mdl-details-parent-container">
      <div>
        <Breadcrumbs items={breadcrumbItems} />
      </div>
      <div className="mdl-details-container">
        <div className="mdl-details-container-ele mdl-flex-2">
          <DetailsOverview
            title={modelData?.title || ''}
            type={formatModelType(modelData?.Type)}
            title_description={modelData?.description || ''}
            customer={brandImage}
            customerRedirectUrl={modelData?.brand_url ?? ''}
            image={heroImage}
          />
          {modelData?.long_description && (
            <DetailsDescription description={modelData?.long_description} />
          )}
          {modelData?.videos?.length ? <DetailsVideos videos={modelData.videos} /> : null}
          {modelData?.metrics && <DetailsMetrics metrics={modelData?.metrics} />}
          {modelData?.links && <DetailsLinks _title="Important Links" links={modelData?.links} />}
        </div>
        <div className="mdl-details-container-ele mdl-flex-1">
          {/* Skip a box entirely when its list is missing or empty */}
          {modelData?.kit?.length ? <DetailsParameter title="Kits" items={modelData.kit} /> : null}
          {modelData?.device?.length ? (
            <DetailsParameter title="Devices" items={modelData.device} />
          ) : null}
          {modelData?.use_case?.length ? (
            <DetailsParameter title="Use Cases" items={modelData.use_case} />
          ) : null}
          {modelData?.domain?.length ? (
            <DetailsParameter title="Domains" items={modelData.domain} />
          ) : null}
          {modelData?.application?.length ? (
            <DetailsParameter title="Applications" items={modelData.application} />
          ) : null}
          {modelData?.sensors?.length ? (
            <DetailsParameter title="Sensors" items={modelData.sensors} />
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ModelDetailsContainerFixed;