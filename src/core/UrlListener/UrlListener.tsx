import { useEffect, useCallback } from 'react';
import { Routes, Route, useLocation } from 'react-router'; 
import { useAppDispatch } from '../../store/hooks';
import { history } from '../../utils/history';
import { setSearch } from '../../store/creators';
import { RepairService } from '../../components';

export function UrlListener() {
  const dispatch = useAppDispatch();
  const location = useLocation(); 

  const syncReduxWithUrl = useCallback((currentLocation: typeof history.location) => {
    const searchParams = new URLSearchParams(currentLocation.search);    
    const filter = searchParams.get('filter');
    dispatch(setSearch(filter ? filter : ''));
  }, [dispatch]); 

  useEffect(() => {
    syncReduxWithUrl(location);
  }, [location, syncReduxWithUrl]);

  return (
    <Routes>
      <Route path="/" element={<RepairService />} />
    </Routes>
  );
}
