import { useEffect } from 'react';

const VoiceAssistantRedirect = () => {
  useEffect(() => {
    window.location.href = 'https://deepcraft-voice-assistant.infineon.com';
  }, []);
  return null;
};

export default VoiceAssistantRedirect;
