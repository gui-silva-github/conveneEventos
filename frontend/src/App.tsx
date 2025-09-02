import {
  Navigate, 
  RouterProvider,
  createBrowserRouter
} from "react-router-dom"
import { QueryClientProvider } from "@tanstack/react-query"

import Events from "./pages/Events/Events.tsx"
import EventDetails from "./pages/EventDetails/EventDetails.tsx"
import NewEvent from "./pages/NewEvent/NewEvent.tsx"
import EditEvent, { loader as editEventLoader, action as editEventAction } from "./pages/EditEvent/EditEvent.tsx"
import { queryClient } from "./util/http.ts"
import type { FC } from "react"

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/events" />
  },
  {
    path: '/events',
    element: <Events />,
    children: [
      {
        path: 'new',
        element: <NewEvent />
      },
    ],
  },
  {
    path: '/events/:id',
    element: <EventDetails />,
    children: [
      {
        path: 'edit',
        element: <EditEvent />,
        loader: editEventLoader,
        action: editEventAction        
      }
    ]
  }
])

const App: FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

export default App

