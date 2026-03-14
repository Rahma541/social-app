
import { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useQuery } from "@tanstack/react-query";
import { getProfileInfo } from "../Components/Service/Profil.Service";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [userId, setUserId] = useState("");
  const [userToken, setUserToken] = useState(() => {
    return localStorage.getItem("userToken");
  });

  function saveUserToken(token) {
    if (token) {
      localStorage.setItem("userToken", token);
    } else {
      localStorage.removeItem("userToken");
    }
    setUserToken(token);
  }

  function logout() {
    localStorage.removeItem("userToken");
    setUserToken(null);
  }

  useEffect(() => {
    if (userToken) {
      const decoded = jwtDecode(userToken);
      setUserId(decoded.user);
      console.log(decoded);

    }
  }, [userToken]);

  const { data } = useQuery({
    queryKey: ["user-profile", userId],
    queryFn: getProfileInfo,
    select: (data) => data.data.posts,
    enabled: !!userToken
  })


  return (
    <AuthContext.Provider value={{ userToken, saveUserToken, userId, logout, userInfo: data?.data.user }}>
      {children}
    </AuthContext.Provider>
  )
}
