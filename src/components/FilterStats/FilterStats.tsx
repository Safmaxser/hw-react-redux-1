import { useSelector } from 'react-redux';
import { selectFilterStats } from '../../store/selectors';

export function FilterStats() {
  const filterStats = useSelector(selectFilterStats);

  return (
    <div className="repair-service__stats">
      Найдено: 
      <div className="repair-service__stats-count">
        {filterStats.found}
      </div>
      из
      <div className="repair-service__stats-count">
        {filterStats.total}
      </div>
      услуг
    </div>
  );
}
