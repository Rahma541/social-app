
import { RouterProvider } from 'react-router-dom'
import './App.css'
import { router } from './Routing/AppRoutes'
import {QueryClient , QueryClientProvider } from '@tanstack/react-query'
import { ToastContainer } from 'react-toastify'

import { Offline } from 'react-detect-offline'
import { Alert } from '@heroui/react'
import AuthProvider from './Context/AuthContext'

const queryClient = new QueryClient ()

function App() {
  return (
  <>
     <QueryClientProvider  client={queryClient}>
    <AuthProvider>
     <RouterProvider router={router}/>
   </AuthProvider>   
    </QueryClientProvider>

    <ToastContainer
  position="top-center"
  autoClose={2000}
  hideProgressBar={false}
  newestOnTop={true}
  closeOnClick
  pauseOnHover
  theme="colored"/>
 {/* <Offline>
        <Alert
          className="fixed top-20 end-4 w-auto"
          color="danger"
          title="You are offline"
        />
      </Offline> */}
        </>
  )
}

export default App
