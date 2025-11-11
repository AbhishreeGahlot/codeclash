"use client";

import { api } from "@/convex/_generated/api";
import React, { createContext, useEffect ,useState} from "react";
import { useMutation } from "convex/react";
import { useUser } from "@clerk/nextjs";
import { UserDetailContext } from "@/context/UserDetailContext";

function Provider({ children }: any) {
  const { user } = useUser();
  const CreateUser = useMutation(api.users.CreateNewUser);
  const [userDetail , setUserDetail] = useState<any>();

  console.log(user);
  useEffect(() => {
    user && CreateNewUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const CreateNewUser = async () => {
    if(user){
    const result = await CreateUser({
      email: user?.primaryEmailAddress?.emailAddress ?? "",
      name: user?.fullName ?? "",
      imageUrl: user?.imageUrl ?? "",
    });
    console.log(result);
    setUserDetail(result);
  }
}
  return(
    <UserDetailContext.Provider value={{userDetail, setUserDetail}}>
      <div>{children}</div>
    </UserDetailContext.Provider>
  )
}

export default Provider

export const useUserDetailContext=()=>{
  return createContext(UserDetailContext);
}