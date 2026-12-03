import { useEffect } from 'react';
import UpArrow from '../assets/key_up.svg';

//scroll to top button with listenr to window scroll event
const ScrollToTop = () => {
  useEffect(() => {
    const handleScroll = () => {
      const button = document.getElementById('topBtn');
      if (!button) {
        return;
      }

      if (window.scrollY > 100) {
        button.style.display = 'block';
      } else {
        button.style.display = 'none';
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button className="float-btn" onClick={scrollToTop} id="topBtn">
      <img src={UpArrow} alt="^" />
    </button>
  );
};

export default ScrollToTop;
