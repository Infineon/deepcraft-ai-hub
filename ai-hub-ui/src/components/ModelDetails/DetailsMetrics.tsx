import React from 'react';
import DetailsCard from './DetailsCard';
import { DetailMetricProps, Metric } from '../../utils/interface';

const DetailsMetrics: React.FC<DetailMetricProps> = ({ metrics }) => {
  return (
    <DetailsCard title="Metrics & Performance">
      {metrics ? (
        <div className="mdl-details-grid-container">
          {(metrics as Metric[]).map((metric) => {
            return (
              <DetailsCard
                key={metric?.label}
                title={metric?.label}
                className="mdl-details-metrics-card"
                titleClass="mdl-details-metrics-card-title"
              >
                {Array.isArray(metric?.value) ? (
                  metric.value.map((value, index) => (
                    <p
                      key={index}
                      style={{
                        wordWrap: 'break-word',
                        display: 'inline-block',
                        marginRight: '1.5rem',
                        marginTop: '5px',
                      }}
                    >
                      {value}
                    </p>
                  ))
                ) : (
                  <p style={{ wordWrap: 'break-word' }}>{metric?.value}</p>
                )}
                {metric?.note && (
                  <p className="mdl-details-metrics-card-subcontent">{metric.note}</p>
                )}
              </DetailsCard>
            );
          })}
        </div>
      ) : (
        <p className="mdl-deatiils-card-description">
          {' '}
          Metrics data currently not available. Please Stay tuned for further updates
        </p>
      )}
    </DetailsCard>
  );
};

export default DetailsMetrics;
