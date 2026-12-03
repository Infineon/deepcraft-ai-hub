import { ModelFilterGroupProps } from '../../utils/interface';

const ModelFilterGroup: React.FC<ModelFilterGroupProps> = ({
  title,
  items,
  selectedItems,
  toggleHandler,
  isColapse = false,
}) => {
  const getCount = () => (selectedItems.size > 0 ? `( ${selectedItems.size} )` : '( All )');

  const mappedFilters = items.map((filterField) => (
    <label key={filterField} className="filter-lable-mdl">
      <span className="flex-start">
        <input
          className="filter-checkbox-mdl"
          type="checkbox"
          checked={selectedItems.has(filterField)}
          onChange={() => toggleHandler(filterField)}
        />
        {filterField}
      </span>
    </label>
  ));

  if (isColapse) {
    return (
      <details className="dropdown-group-mdl">
        <summary>
          <h5 className="filter-heading-mdl">
            {title} {` ${getCount()}`}
          </h5>
        </summary>
        <div className="filter-group-mdl">{mappedFilters}</div>
      </details>
    );
  }

  return (
    <div className="filter-group-mdl">
      <h5 className="filter-heading-mdl">
        {title} {` ${getCount()}`}
      </h5>
      {mappedFilters}
    </div>
  );
};

export default ModelFilterGroup;
