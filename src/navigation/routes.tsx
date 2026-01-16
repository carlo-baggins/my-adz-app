import {createBrowserRouter} from 'react-router-dom';

import App from '../App';
import FondoComune from '../pages/fondocomune/fondocomune';



const router = createBrowserRouter(
    [
        {
            path : '/',
            element : <App></App>,
            children : [
                {
                    path : 'fondocomune',
                    element : <FondoComune></FondoComune>
                }
            ]
        }
    ]
);

export default router;