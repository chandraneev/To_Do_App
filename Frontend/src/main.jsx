import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {createBrowserRouter, RouterProvider, Navigate} from 'react-router-dom';
import { Todoprovider } from './store/todo_item_store';
import App from './App';
import Registration from './components/Register';
import Login from './components/Login';
import 'bootstrap/dist/css/bootstrap.min.css';

const router = createBrowserRouter([
  {
    path: "/",
    element:<Navigate to="/todo" replace/>
  },
  {
    path:"/registration",
    element:<Registration/>,
  },
  {
    path:"/login",
    element:<Login/>,
  },
  {
     path:"/todo",
    element:<App/>,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Todoprovider>
    <RouterProvider router={router}/>
    </Todoprovider>
  </StrictMode>,
)
