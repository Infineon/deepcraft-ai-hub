import { FilterState, Models } from '../utils/interface';
import { loadModelDataWithWorker } from './loadModelWorkerApi';
import { parseModelTypes } from '../utils/modelType';

//variable to cache the models data globally druing the page load
let cachedModelsData: Record<string, Models> | null = null;

//function to check and preload data with webworker
const preloadModelsData = async (): Promise<void> => {
  if (cachedModelsData) return;

  try {
    cachedModelsData = await loadModelDataWithWorker();
  } catch (err) {
    console.error('Error loading models data from worker:', err);
    cachedModelsData = {};
    throw err;
  }
};

//function to fetch models list with filters applied and pagination
const fetchModels = (() => {
  let lastFilterKey: string | null = null;
  let lastFilteredModels: Models[] = [];

  return async (filters: FilterState, page = 1, limit = 9, fetchAll: boolean = false) => {
    try {
      const modelsData: Record<string, Models> = getModelsData();
      const allModels: Models[] = Object.values(modelsData);

      const filterKey = JSON.stringify({
        domain: Array.from(filters.domain).sort(),
        modelType: Array.from(filters.modelType).sort(),
        kit: Array.from(filters.kit).sort(),
        device: Array.from(filters.device).sort(),
        application: Array.from(filters.application).sort(),
      });

      if (filterKey !== lastFilterKey) {
        //recaculate the filterd modles if filter last filter key changes
        lastFilteredModels = allModels.filter((model: Models) => {
          const isDomain =
            filters.domain.size === 0 ||
            !!model?.domain?.some((domain: string) => filters.domain.has(domain));

          const modelTypes = parseModelTypes(model?.Type);
          const isModelType =
            filters.modelType.size === 0 ||
            modelTypes.some((modelType: string) => filters.modelType.has(modelType));

          const isKit =
            filters.kit.size === 0 || !!model?.kit?.some((kit: string) => filters.kit.has(kit));

          const isDevice =
            filters.device.size === 0 ||
            !!model?.device?.some((device: string) => filters.device.has(device));

          const isApp =
            filters.application.size === 0 ||
            !!model?.application?.some((app: string) => filters.application.has(app));

          return isDomain && isModelType && isKit && isDevice && isApp;
        });

        lastFilterKey = filterKey;
      }
      if (fetchAll) {
        return {
          data: {
            filtered_data: lastFilteredModels,
            current_page: 1,
            total_page: 1,
          },
        };
      }

      const total = lastFilteredModels.length;
      const totalPages = Math.ceil(total / limit);
      const start = (page - 1) * limit;
      const paginatedData = lastFilteredModels.slice(start, start + limit);
      return {
        data: {
          filtered_data: paginatedData,
          current_page: page,
          total_page: totalPages,
        },
      };
    } catch (error) {
      console.error('error fetching models', error);
      throw error;
    }
  };
})();

const fetchAllModels = () => {
  return Object.values(cachedModelsData || {});
};

//function to fetch detial of the model with given name
const fetchModelDetailsByName = async (name: string): Promise<any> => {
  try {
    const modelsData: Record<string, Models> = getModelsData();
    return { data: { modelDetails: modelsData[`${name}`] } };
  } catch (error) {
    console.error('error fetching modles by name', error);
    throw error;
  }
};

//function to fetch filter values (domain, devices,kits, applications)
const fetchModelFilterFields = async () => {
  try {
    const modelsData: Record<string, Models> = getModelsData();
    const allModels: Models[] = Object.values(modelsData);

    const domainSet = new Set<string>();
    const ModelTypeSet = new Set<string>();
    const kitSet = new Set<string>();
    const deviceSet = new Set<string>();
    const applicationSet = new Set<string>();

    for (const model of allModels) {
      if (Array.isArray(model?.domain)) {
        model.domain.forEach((d: string) => domainSet.add(d));
      }
      if (Array.isArray(model?.kit)) {
        model.kit.forEach((k: string) => kitSet.add(k));
      }
      if (Array.isArray(model?.device)) {
        model.device.forEach((d: string) => deviceSet.add(d));
      }
      if (Array.isArray(model?.application)) {
        model.application.forEach((a: string) => applicationSet.add(a));
      }
      parseModelTypes(model?.Type).forEach((modelType) => ModelTypeSet.add(modelType));
    }

    const filterFields: Record<string, string[]> = {
      domain: Array.from(domainSet).sort(),
      modelType: Array.from(ModelTypeSet).sort(),
      kit: Array.from(kitSet).sort(),
      device: Array.from(deviceSet).sort(),
      application: Array.from(applicationSet).sort(),
    };
    console.log('filter fields', filterFields);

    return { data: { filter_fields: filterFields } };
  } catch (error) {
    console.error('error fetching model filter fields', error);
    throw error;
  }
};

const getModelsData = (): Record<string, Models> => {
  if (!cachedModelsData) {
    throw new Error('modle data not loaded  check preloadModelsData result');
  }
  return cachedModelsData;
};

export {
  fetchModels,
  fetchAllModels,
  fetchModelDetailsByName,
  fetchModelFilterFields,
  preloadModelsData,
};
