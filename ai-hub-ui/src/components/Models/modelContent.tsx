import ModelCard from './modelCard';
import { ModelContentProps, Models } from '../../utils/interface';
import CardImg from '../../assets/Obstacle-detection.webp';
import ModelContentHeader from './modelContentHeader';
import { isValidImageName } from '../../utils/utils';
import ModelNotFound from './modelNotFound';
import Loader from '../Loader';
import { formatModelType } from '../../utils/modelType';
import { assetUrl } from '../../utils/assetUrl';

const IMAGE_EXTS = ['png', 'jpg', 'jpeg', 'webp', 'svg'];

const buildBucketUrl = (imageId?: string | number): string => {
  if (!imageId || !isValidImageName(imageId)) return '';
  const idStr = String(imageId).trim();

  // If the id already has an extension, just return it
  if (/\.(png|jpe?g|svg|webp)$/i.test(idStr)) {
    return assetUrl(`images/${idStr}`);
  }

  // Try common extensions to see which one might exist (no HEAD request here; optimistic)
  // We return the first guessed URL; optionally you could attempt runtime probing with an Image object.
  for (const ext of IMAGE_EXTS) {
    return assetUrl(`images/${idStr}.${ext}`);
  }

  return assetUrl(`images/${idStr}`);
};

/* Component to render the model list view using only bucket /images paths */
const ModelContent: React.FC<ModelContentProps> = ({ models, isModelsLoading }) => {
  if (isModelsLoading) {
    return (
      <div className="mdl-content-grid">
        <Loader message="Loading Models, Please Stay Tuned..." />
      </div>
    );
  }

  return (
    <div>
      <ModelContentHeader />
      {models?.length > 0 ? (
        <div className="mdl-content-grid">
          {models.map((model: Models) => {
            const thumb =
              isValidImageName(model.thumbnail_image_id)
                ? buildBucketUrl(model.thumbnail_image_id) || CardImg
                : CardImg;

            const brand =
              model.brand_image_id
                ? buildBucketUrl(model.brand_image_id) || ''
                : '';

            return (
              <ModelCard
                key={model.title}
                image={thumb}
                title={model.title}
                type={formatModelType(model.Type)}
                customer={brand}
                customerRedirectUrl={model.brand_url ?? ''}
                description={model.description}
                domain={model.domain}
              />
            );
          })}
        </div>
      ) : (
        <ModelNotFound />
      )}
    </div>
  );
};

export default ModelContent;