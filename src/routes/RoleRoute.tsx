import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

interface Props {
  children: React.ReactNode;
  allowedRoles: ("admin" | "user")[];
}

const RoleRoute = ({ children, allowedRoles }: Props) => {
  const { user } = useAuth();

  // No user or role not allowed

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" />;
  }

  //Allowed
  
  return children;
};

export default RoleRoute;