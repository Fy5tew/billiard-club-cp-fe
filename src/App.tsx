import { BrowserRouter } from 'react-router';

import { routes } from './routes';

export const App = () => {
  return <BrowserRouter>{routes}</BrowserRouter>;
};
