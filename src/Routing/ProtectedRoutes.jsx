
import { Navigate } from 'react-router-dom';

function ProtectedRoutes({children}) {
    const token = localStorage.getItem("userToken");
    if(token) return children
    return (
  
        <Navigate to={'/auth/login'}/>
      
    );
}

export default ProtectedRoutes;