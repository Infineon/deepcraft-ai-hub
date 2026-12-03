import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchModelDetailsByName } from '../../api/modelsApi';
import ModelDetailsContainer from '../../components/ModelDetails/ModelDetailsContainer';
import { useNavigate } from 'react-router-dom';
import Spinner from '../../components/Spinner';

const ModelDetailsPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const {
    data: modelData,
    isLoading: modelDetailsLoading,
    isError,
  } = useQuery({
    queryKey: ['modelDetails', name],
    queryFn: () => fetchModelDetailsByName(name || ''),
    retry: 2,
    refetchOnWindowFocus: false,
  });

  if (modelDetailsLoading) {
    return <Spinner styles={{ height: '70vh', width: '100%' }} />;
  }

  if (isError) {
    navigate('/');
  }

  if (modelData?.status_code === 404) {
    return (
      <center>
        <div>{modelData?.message}</div>
      </center>
    );
  }

  return <ModelDetailsContainer modelData={modelData?.data?.modelDetails || {}} />;
};

export default ModelDetailsPage;
