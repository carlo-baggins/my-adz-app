import { Outlet } from 'react-router'
import './App.css'
import NavigationBar from './navigation/NavigationBar'


function App() {


  return (
    <>
      <div className='container app-container'>
        <NavigationBar></NavigationBar>
        <div className='container app-body-container'>
          <div className="row">
            <div className='col-12'>
                ADZ
            </div>
          </div>
          <div className="row">
            <div className='col-12'>
              <Outlet></Outlet>
            </div>
          </div>

        </div>
      </div>
      <p className="read-the-docs">
        App by Carlo
      </p>
    </>
  )
}

export default App
