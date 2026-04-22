import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

interface Props {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
  const { token } = useAuth();

  // Not logged in
  
  if (!token) {
    return <Navigate to="/login" />;
  }

  // Logged in
  return children;
};

export default ProtectedRoute;