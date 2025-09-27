import ReactDOM from 'react-dom/client';
import App from './App.jsx';
<<<<<<< HEAD
import './index.css';
import Login from './pages/Login';
import AuthProvider from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <App />
            </PrivateRoute>
          }
        />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);
=======
import './index.css'
ReactDOM.createRoot(document.getElementById('root')).render(<App/>)
>>>>>>> 0e885d0cd4fb16bd9f984bcc38343cdc3bd8a6b0
