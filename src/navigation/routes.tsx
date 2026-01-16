import {createBrowserRouter} from 'react-router-dom';

import App from '../App';
import FondoComune from '../pages/fondocomune/fondocomune';
import Home from '../pages/home/home';
import Iscrizione from '../pages/iscrizioni/iscrizione';



const router = createBrowserRouter(
    [
        {

            element : <App></App>,
            children : [
                {
                    path : 'fondocomune',
                    element : <FondoComune></FondoComune>
                },
                {
                    path : 'home',
                    element : <Home/>
                },
                {
                    path : '/',
                    element : <Home/>
                },
                {
                    path : 'eventi',
                    element : <Iscrizione/>
                }
            ]
        }
    ]
);

export default router;