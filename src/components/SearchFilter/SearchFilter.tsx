import { useRef } from 'react';
import type { ChangeEventHandler } from 'react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { setSearch, clearSearch } from '../../store/creators';

export function SearchFilter() {
  const dispatch = useAppDispatch();
  const filter = useAppSelector((state) => state.filter); 
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange: ChangeEventHandler<HTMLInputElement> = event => {
    const { value } = event.target;
    dispatch(setSearch(value));
  }

  const handleReset: () => void = () => {
    dispatch(clearSearch());    
    if (inputRef.current) {
      inputRef.current.focus();
    }
  } 

  return (
    <div className="repair-service__search">
      <label className="repair-service__search-label" htmlFor="search">Поиск услуг...</label>
      <div className="repair-service__search-input-block">
        <input
          ref={inputRef}
          className="repair-service__search-input"
          type="text"
          id="search"
          value={filter.searchValue}
          onChange={handleChange}
        />
        <button className="repair-service__btn-reset" type="button" onClick={() => handleReset()}>✖</button>
      </div>       
    </div>
  );
}
