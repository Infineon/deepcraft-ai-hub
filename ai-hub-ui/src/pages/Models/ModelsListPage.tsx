import React, { useState } from 'react';
import { fetchAllModels, fetchModelFilterFields } from '../../api/modelsApi';
import ModelContent from '../../components/Models/modelContent';
import ModelFilters from '../../components/Models/modelFilters';
import { useQuery } from '@tanstack/react-query';
import useDebounce from '../../hooks/useDebounce';
import useModelsData from '../../hooks/useModelsData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import Loader from '../../components/Loader';
import ScrollToTop from '../../components/ScrollToTop';
import { useModelsContext } from '../../context/modelContext';
import { searchModels } from '../../utils/searchModels';
import Hero from '../../components/Common/Hero';
import { appConfig } from '../../config/appConfig';
import HeroImage from '../../assets/hero-image.webp';

//react functional component returns page which displays list of models with applied filters and pagination
const ModelsListPage: React.FC = () => {
  const { filters, setFilters } = useModelsContext();

  const [searchValue, setSearchValue] = useState<string>('');
  const debouncedSearchValue = useDebounce<string>(searchValue, 300);

  //get the filter fields with unique value in model data
  const { data: modelFiltersFields, isLoading: _modleFilterFieldsLoading } = useQuery({
    queryKey: ['modelFilterFields'],
    queryFn: fetchModelFilterFields,
    retry: 2,
    refetchOnWindowFocus: false,
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });

  // query var to store models data
  const {
    data: modelData,
    isLoading: modelsLoading,
    fetchNextPage,
    hasNextPage,
  } = useModelsData(filters);

  //query to fetch total filtered models data
  const { data: searchData, isLoading: isSearchModelsLoading } = useQuery({
    queryKey: ['searchModels'],
    queryFn: fetchAllModels,
    enabled: debouncedSearchValue !== '',
    placeholderData: (prev) => prev,
  });

  const setRef = useIntersectionObserver({
    intersectionHandler: fetchNextPage,
    isActive: hasNextPage,
    isDisabled: !(debouncedSearchValue === ''),
  });

  //function to clear all the selected filters
  const clearFilters = () => {
    setFilters({
      domain: new Set(),
      modelType: new Set(),
      kit: new Set(),
      device: new Set(),
      application: new Set(),
    });
  };

  return (
    <div className="mdl-list-parent-container">
      <div className="mdl-list-flex-wrapper">
        <div className="flex-1" />
        <div className="mdl-list-content-container">
          <Hero
            title={appConfig?.HomeHero?.title}
            description={appConfig?.HomeHero?.description}
            sub_description={appConfig?.HomeHero?.sub_description}
            image={HeroImage}
          />

          <div className="mdl-list-container">
            {/* div for filter section */}
            <div id="mdl-list-filters" className="mdl-list-filters">
              <ModelFilters
                filters={filters}
                setFilters={setFilters}
                clearFilters={clearFilters}
                filterFields={modelFiltersFields?.data?.filter_fields ?? {}}
                setSearchValue={setSearchValue}
              />
            </div>

            {/* div for display models overview section*/}
            <div id="mdl-list-cards" className="mdl-list-cards">
              <ModelContent
                models={
                  debouncedSearchValue === ''
                    ? modelData?.pages?.flatMap((page) => page?.data?.filtered_data) || []
                    : searchModels(searchData || [], debouncedSearchValue)
                }
                isModelsLoading={modelsLoading || isSearchModelsLoading}
              />
              {/* intersection observer to fetch models when come ito view port */}
              <div ref={setRef}>
                {hasNextPage && debouncedSearchValue === '' ? (
                  <Loader message={'Loading Models,Please Stay Tuned...'} />
                ) : (
                  ''
                )}
              </div>
            </div>
          </div>
        </div>

        {/* div for components like float btns like chatbot */}
        <div className="mdl-list-float-btns">
          <ScrollToTop />
        </div>
      </div>
    </div>
  );
};

export default ModelsListPage;
