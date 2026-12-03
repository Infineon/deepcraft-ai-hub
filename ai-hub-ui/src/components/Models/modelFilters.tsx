import React from 'react';
import { ModelFiltersProps } from '../../utils/interface';
import ModelFilterGroup from './modelFilterGroup';
import FilterIcon from '../../assets/filter.svg';

const ModelFilters: React.FC<ModelFiltersProps> = ({
  filters,
  setFilters,
  clearFilters,
  filterFields,
  setSearchValue,
}) => {
  const searchRef = React.useRef({ value: '' });

  //function to toggle the checkbox and update the field in the filters set for that  filter grp
  const toggleFilter = (
    type: 'domain' | 'modelType' | 'kit' | 'device' | 'application',
    key: string,
  ) => {
    setFilters((prev) => {
      const updated = new Set(prev[type]);
      if (updated.has(key)) {
        updated.delete(key);
      } else {
        updated.add(key);
      }
      return { ...prev, [type]: updated };
    });
    // window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearSearchFilter = () => {
    setSearchValue('');
    searchRef.current.value = '';
  };
  const hasActiveFilters = (): boolean => {
    const anyFilterSelected = Object.values(filters).some((filter) => filter.size > 0);
    const isSearchActive = searchRef?.current?.value.trim() !== '';

    return anyFilterSelected || isSearchActive;
  };

  return (
    <div className="filter-panel-mdl">
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img className="filter-title-mdl" src={FilterIcon} alt="" />
        <h3 className="filter-title-mdl"> Filters</h3>
      </div>

      <label className="filter-lable-mdl search">
        Search
        <input
          type="text"
          placeholder="Search Models"
          className="search-box-mdl"
          onChange={(event) => {
            setSearchValue(event.target.value);
            searchRef.current = event.target;
          }}
        />
      </label>

      <ModelFilterGroup
        title="Domains"
        items={filterFields?.domain || []}
        selectedItems={filters.domain}
        toggleHandler={(field) => toggleFilter('domain', field)}
      />
      <ModelFilterGroup
        title="Type"
        items={filterFields?.modelType || []}
        selectedItems={filters.modelType}
        toggleHandler={(field) => toggleFilter('modelType', field)}
        isColapse
      />

      <ModelFilterGroup
        title="Kits"
        items={filterFields?.kit || []}
        selectedItems={filters.kit}
        toggleHandler={(field) => toggleFilter('kit', field)}
        isColapse
      />

      <ModelFilterGroup
        title="Devices"
        items={filterFields?.device || []}
        selectedItems={filters.device}
        toggleHandler={(field) => toggleFilter('device', field)}
        isColapse
      />

      <ModelFilterGroup
        title="Applications"
        items={filterFields?.application || []}
        selectedItems={filters.application}
        toggleHandler={(field) => toggleFilter('application', field)}
        isColapse
      />

      <button
        onClick={() => {
          clearFilters();
          clearSearchFilter();
        }}
        className={`clear-btn-mdl ${hasActiveFilters() ? 'bg-green-mdl' : 'bg-gray-mdl'}`}
      >
        Clear All Filters
      </button>
    </div>
  );
};

export default ModelFilters;
