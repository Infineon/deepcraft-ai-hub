import { HeroProps } from '../../utils/interface';
const Hero: React.FC<HeroProps> = ({ title, description, image, sub_description }) => {
  return (
    <div className="hero-container">
      <div className="hero-description">
        <h1 className="hero-title">{title}</h1>
        {description && Array.isArray(description) ? (
          description.map((desc, index) => (
            <p key={index} className="hero-subtitle">
              {desc}
            </p>
          ))
        ) : (
          <p className="hero-subtitle">{description}</p>
        )}
        {sub_description && sub_description.length > 0 && (
          <ul className="hero-subdescription-list">
            {sub_description.map((item, index) => (
              <li key={index} className="hero-subdescription-item">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="hero-image-container">
        <img src={image} alt="Hero" className="hero-image" />
      </div>
    </div>
  );
};

export default Hero;
