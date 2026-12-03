import Hero from '../components/Common/Hero';
import { appConfig } from '../config/appConfig';
import HeroImage from '../assets/hero-image.webp';
import InfineonLogo from '../assets/logo.svg';
import EmbedurLogo from '../assets/embedur.svg';
import ModelNovaLogo from '../assets/modelnova.svg';
import Breadcrumbs from '../components/Common/BreadCrumbs';
const About = () => {
  const breadcrumbItems = [{ name: 'Home', link: '/' }, { name: 'About' }];

  return (
    <div className="about-page-container">
      <Breadcrumbs items={breadcrumbItems} />
      <div style={{ marginTop: '1rem' }} />
      <Hero
        title={appConfig?.AboutHero?.title}
        description={appConfig?.AboutHero?.description}
        image={HeroImage}
      />

      <div style={{ marginTop: '2rem' }}>
        <p className="about-page-font">
          Take AI-enabled products to production: no matter where you are in your Edge AI journey, you can leverage the <strong>DEEPCRAFT{'\u2122'} AI Suite</strong>  to add low-power, intelligent features to your embedded devices. Build your custom model using our development platform, bring your own model and convert it for the edge, or use our tools and solutions for a fast, easy path to Edge AI-enabled devices.
        </p>

        <p className="about-page-font">
          <strong>DEEPCRAFT{'\u2122'} AI Hub</strong> was created in collaboration with{' '}
          <strong><a href='https://www.embedur.ai/?utm_source=infineon_site&utm_medium=referral&utm_campaign=promotion' target='_blank' style={{textDecoration:"none"}}>embedUR Systems</a></strong>, leveraging their deep expertise in Edge AI, model
          optimization, and MLOps through the <strong><a href='https://www.modelnova.ai' target='_blank' style={{textDecoration:"none"}}>ModelNova.ai</a> </strong>platform. This
          partnership enables our customers to bring responsive, intelligent, AI-powered devices to
          the edge.
        </p>

        <p className="about-page-font">
          Find the right Edge AI software for you with the{' '}
          <strong>DEEPCRAFT{'\u2122'} AI Hub</strong> – powered by <strong>Infineon</strong> and{' '}
          <strong>embedUR</strong>.
        </p>
      </div>

      <div className="about-image-container">
        <img
          className="about-image"
          src={InfineonLogo}
          alt="infineon"
          onClick={() => window.open('https://www.infineon.com/', '_blank', 'noopener')}
        />
        <img
          className="about-image"
          src={EmbedurLogo}
          alt="embedUR"
          onClick={() =>
            window.open(
              'https://www.embedur.ai/?utm_source=infineon_site&utm_medium=referral&utm_campaign=promotion',
              '_blank',
              'noopener',
            )
          }
        />
        <img
          className="about-image"
          src={ModelNovaLogo}
          alt="ModelNova"
          onClick={() => window.open('https://www.modelnova.ai', '_blank', 'noopener')}
        />
      </div>
    </div>
  );
};

export default About;
