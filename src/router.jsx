import { createBrowserRouter } from 'react-router'
import AddCoffee from './AddCoffee'
import UpdateCoffee from './UpdateCoffee'
import MainLayout from './MainLayout'
import CoffeeDetails from './CoffeeDetails'
import CoffeeCard from './CoffeeCard'
import SignIn from './SignIn'
import SignUp from './SignUp'

const router = createBrowserRouter([
    {
      path: '/',
      element: <MainLayout/>,
      loader: () => fetch('http://localhost:5000/coffee'),
      children: [
        {
          path: '/',
          element:<CoffeeCard/>
        }
      ]
    },
    {
        path:'addCoffee',
        element:<AddCoffee />,
    },
    {
        path:'updateCoffee/:_id',
        element:<UpdateCoffee/>,
        loader: ({params}) => fetch(`http://localhost:5000/coffee/${params._id}`)
    },
    {
      path:'coffeeDetails/:_id',
      element:<CoffeeDetails/>,
      loader: ({params}) => fetch(`http://localhost:5000/coffee/${params._id}`)
    },
    {
      path: 'signIn',
      element: <SignIn />
    },
    {
      path: 'signUp',
      element: <SignUp />
    }
  ])

export default router