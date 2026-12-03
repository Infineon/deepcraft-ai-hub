import React, { Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import '../styles/modelListPage.css';
import '../styles/modelDetails.css';
import '../styles/common.css';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

//imports for componets exposed by the app with lazy loading to avoid eager fetching of all the components
const NotFound = React.lazy(() => import('../pages/NotFound'));
const ModelsListPage = React.lazy(() => import('../pages/Models/ModelsListPage'));
const ModelDetailsPage = React.lazy(() => import('../pages/Models/ModelsDetailsPage'));
const VoiceAssistantRedirect = React.lazy(() => import('../components/Redirect/VoiceAssistant'));
const About = React.lazy(() => import('../pages/About'));
import Header from '../components/Header';
import Spinner from '../components/Spinner';
import { preloadModelsData } from '../api/modelsApi';
import Footer from '../components/Footer';
import { appConfig } from '../config/appConfig';

/*app route componet for rounting between pages*/
const AppRoute = () => {
  const [loadingModels, setLoadingModels] = React.useState(true);
  const location = useLocation();

  useEffect(() => {
    (async () => {
      try {
        await preloadModelsData();
      } catch (error) {
        console.error('Error preloading models data:', error);
      } finally {
        setLoadingModels(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (window.gtag) {
      window.gtag('config', 'G-SLW8GS4TBC', { page_path: location.pathname });
    }
  }, [location]);

  return (
    <>
      <Header />
      {loadingModels ? (
        <Spinner styles={{ height: '100vh', width: '100%' }} />
      ) : (
        <Suspense fallback={<Spinner styles={{ height: '100vh', width: '100%' }} />}>
          <div className="mt-vh-15" />
          <div style={{ minHeight: '85vh' }}>
            <Routes>
              <Route path="/" element={<ModelsListPage />} />
              <Route path="/models/:name" element={<ModelDetailsPage />} />
              <Route path="/solutions/voice-assistant" element={<VoiceAssistantRedirect />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer links={appConfig?.footer_links} />
        </Suspense>
      )}
    </>
  );
};

export default AppRoute;