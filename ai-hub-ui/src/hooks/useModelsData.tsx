import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchModels } from '../api/modelsApi';
import { FilterState } from '../utils/interface';

//hook for fetching models data with infinte scroll for models list page
const useModelsData = (filters: FilterState) => {
  return useInfiniteQuery({
    queryKey: [
      'models',
      [...filters.domain].sort().join(','),
      [...filters.modelType].sort().join(','),
      [...filters.device].sort().join(','),
      [...filters.application].sort().join(','),
      [...filters.kit].sort().join(','),
    ],
    queryFn: async ({ pageParam = 1 }) => {
      return await fetchModels(filters, pageParam, 9);
    },
    initialPageParam: 1,
    retry: 2,
    getNextPageParam: (lastPage) => {
      if (lastPage?.data?.current_page < lastPage?.data?.total_page) {
        return lastPage?.data?.current_page + 1;
      }
      return undefined;
    },
    refetchOnWindowFocus: false,
    placeholderData: (prev) => prev,
  });
};

export default useModelsData;
