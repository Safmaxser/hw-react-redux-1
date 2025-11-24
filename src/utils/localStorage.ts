export const loadState = <T>(): T | undefined => {
  try {
    const serializedState = localStorage.getItem('reduxState');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState) as T;
  } catch (error) {
    console.error('Ошибка загрузки состояния из localStorage:', error);
    return undefined;
  }
};

export const saveState = <T>(state: T): void => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('reduxState', serializedState);
  } catch (error) {
    console.error('Ошибка сохранения состояния в localStorage:', error);
  }
};
