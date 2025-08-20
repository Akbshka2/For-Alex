import { createBrowserRouter } from 'react-router';
import Main from '../../pages/Main/Main';
import ListPage from '../../pages/ListPage/Listpage';

const router = createBrowserRouter([{
  path: '/',
  Component: Main,
  children: [{
    path: 'lists/:listId',
    Component: ListPage,
  }]
}]);

export default router;
