import React from 'react';
import DetailsCard from './DetailsCard';
import { DetailsVideosProps } from '../../utils/interface';
import { getYouTubeEmbedUrl } from '../../utils/youtube';

//component to display the videos of a model: title, short description and the embedded player
const DetailsVideos: React.FC<DetailsVideosProps> = ({ videos }) => {
  return (
    <DetailsCard className="mdl-details-videos-card">
      {videos.map((video, index) => {
        const embedUrl = getYouTubeEmbedUrl(video?.link);
        // Only offer a plain link for https URLs (never javascript: or other schemes)
        const canLink = typeof video?.link === 'string' && /^https:\/\//i.test(video.link.trim());

        return (
          <div className="mdl-video-item" key={`${video?.link}-${index}`}>
            {video?.title && <h4 className="mdl-video-title">{video.title}</h4>}
            {video?.description && <p className="mdl-video-description">{video.description}</p>}

            {embedUrl ? (
              <div className="mdl-video-frame">
                <iframe
                  src={embedUrl}
                  title={video?.title || 'Video'}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
              canLink && (
                <a
                  className="mdl-links-btn mdl-video-fallback-link"
                  href={video.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch video
                </a>
              )
            )}
          </div>
        );
      })}
    </DetailsCard>
  );
};

export default DetailsVideos;
