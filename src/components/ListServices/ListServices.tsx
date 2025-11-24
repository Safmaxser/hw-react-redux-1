import { useSelector } from 'react-redux';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { sortList } from '../../store/creators';
import { selectSortedServices, selectFilterStats } from '../../store/selectors';
import { ItemServices } from '..';
import { sortIcon } from '../../utils';

export function ListServices() {
  const dispatch = useAppDispatch();
  const sort = useAppSelector((state) => state.sorter.sort);  
  const items = useSelector(selectSortedServices);
  const filterStats = useSelector(selectFilterStats);

  const handleSort: (field: string) => void = (field) => {
    if (field === 'name' || field === 'price') {
      dispatch(sortList(field));
    }    
  } 

  return (
    <div className="repair-service__main">            
      <div className="repair-service__headline">
        <button className="repair-service__btn-title title-left" type="button" onClick={() => handleSort("name")}>
          <div className="repair-service__title">Наименование</div>
          <div>{sortIcon(sort.name)}</div>
        </button>
        <button className="repair-service__btn-title title-right" type="button" onClick={() => handleSort("price")}>
          <div className="repair-service__title">Цена</div>
          <div>{sortIcon(sort.price)}</div>
        </button>
      </div>
      <div className="repair-service__list-block">        
        {filterStats.found <= 0 ? (
          <div className="repair-service__notice">
            {filterStats.total <= 0 ? (
              <>Услуги отсутствуют</>
            ) : (
              <>Услуги не найдены</>
            )}  
          </div>        
        ) : (
          <ul className="repair-service__list">
            {items.map(item => (
              <ItemServices key={item.id} item={item} />
            ))}
          </ul>  
        )}              
      </div>
    </div>
  );
}
