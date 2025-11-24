import { FormService, SearchFilter, FilterStats, ListServices, ModalDelete } from '..';

export function RepairService() {
  return (
    <div className="repair-service">
      <FormService />
      <SearchFilter />
      <FilterStats />
      <ListServices />      
      <ModalDelete />
    </div>
  );
}
