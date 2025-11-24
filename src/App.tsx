import { history } from './utils/history';
import { CustomRouter, UrlListener } from './core';
import './App.css';

function App() {
  return (
    <CustomRouter history={history}> 
      <UrlListener />
    </CustomRouter > 
  )
}

export default App
