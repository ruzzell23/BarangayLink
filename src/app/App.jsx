import { BrowserRouter } from 'react-router'
import AppRouter from './router.jsx'
import { StateProvider } from './AppState.jsx'

export default function App() {
  return (
    <StateProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </StateProvider>
  )
}
