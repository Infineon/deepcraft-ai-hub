//models interfaces start//

/* interface to define the structure of the filter state used to store the selected filter data which used 
during get models with filter function */
export interface FilterState {
  domain: Set<string>;
  modelType: Set<string>;
  kit: Set<string>;
  device: Set<string>;
  application: Set<string>;
}
//inteface for filter group component in modles list page
export interface ModelFilterGroupProps {
  title: string;
  items: string[];
  selectedItems: Set<string>;
  toggleHandler: (key: string) => void;
  isColapse?: boolean;
}
/* interface to define the structure of the models which used during storing api response for models table
and other areas where models were used */
export interface Models {
  title: string;
  description: string;
  long_description: string;
  sensors: string[];
  domain: string[];
  application: string[];
  use_case: string[];
  kit: string[];
  device: string[];
  thumbnail_image_id: number | string;
  main_image_id: number | string;
  brand_image_id?: string;
  brand_url?: string;
  links?: { label: string; url: string; heading: string; 'sub-heading': string }[];
  metrics?: { label: string; value: string | string[]; note: string }[];
  videos?: ModelVideo[];
  Type: string | string[];
}

// a video entry of a model (link is normally a YouTube URL)
export interface ModelVideo {
  title?: string;
  description?: string;
  link: string;
}

export interface DetailsVideosProps {
  videos: ModelVideo[];
}

// interface to define the structure for the props passed to the ModelContent component
export interface ModelContentProps {
  models: Models[];
  isModelsLoading: boolean;
}
//inteface to  defnine the structe for props passed to modelCard component
export interface ModelCardProps {
  image: string | number;
  title: string;
  type: string;
  customer: string;
  customerRedirectUrl: string;
  description: string;
  domain: string[];
}
//interfac for model filter component (in models List Page)
export interface ModelFiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  clearFilters: () => void;
  filterFields: Record<string, string[]>;
  setSearchValue: React.Dispatch<React.SetStateAction<string>>;
}

//model intefaces end//

//model details interfaces start//
export interface ModelDetailsContainerProps {
  modelData: Models;
}
export interface BadgeProps {
  name: string;
  className?: string;
}
export interface DetailsCardProps {
  title?: string;
  children: React.ReactNode;
  titleClass?: string;
  className?: string;
}

export interface DetailsOverviewProps {
  title: string;
  title_description: string;
  type: string;
  className?: string;
  customer?: string;
  customerRedirectUrl?: string;
  image?: string | number;
}

export interface DetailsParameterProps {
  title: string;
  items: string[];
}

export interface Metric {
  label: string;
  value: string | string[];
  note: string;
}

export interface DetailMetricProps {
  metrics: Metric[] | undefined;
}

export interface DetailsLink {
  url: string;
  label: string;
  heading: string;
  'sub-heading': string;
}

export interface DetailsLinksProps {
  _title: string;
  links: DetailsLink[] | undefined;
}

export interface DetailsMetaDataProps {
  metaData: {
    'Last Update': string;
    Imported: string;
  };
}

export interface DetailsLinksCardsProps {
  data: DetailsLink;
  heading: string;
  subheading: string;
  link_description: string;
}

//model details interfaces ends//

//hooks interfaces start//
export interface UseIntersectionObserverProps {
  intersectionHandler: () => void;
  isActive: boolean;
  root?: HTMLElement | null;
  rootMargin?: string;
  threshold?: number;
  isDisabled?: boolean;
}
//hooks interface ends

//Breadcrumbs interface starts//
export interface BreadcrumbItem {
  name: string;
  link?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

//breadcrumbs interface ends//

export interface HeroProps {
  title: string;
  description: string | string[];
  sub_description?: string[];
  image: string;
}
