import { useAuthCallback } from "@/app/hooks/useAuthCallback";
import { useAuth, useUser } from "@clerk/expo";
import { useEffect, useRef } from "react";

const AuthSync = () => {
  const { isSignedIn, isLoaded: isAuthLoaded } = useAuth();
  const { user, isLoaded: isUserLoaded } = useUser();
  const { mutate: syncUser } = useAuthCallback();
  const hasSynced = useRef(false);

  console.log("AuthSync Check:", {
    isSignedIn,
    isAuthLoaded,
    hasUser: !!user,
    isUserLoaded,
    hasSynced: hasSynced.current,
  });

  useEffect(() => {
    if (
      isAuthLoaded &&
      isUserLoaded &&
      isSignedIn &&
      user &&
      !hasSynced.current
    ) {
      hasSynced.current = true;
      console.log("user is signed in", user?.emailAddresses[0]?.emailAddress);
      syncUser(undefined, {
        onError: (data) => {
          console.log(data);
          console.log("user not synced with backend", data?.name);
        },
        onSuccess: (data) => {
          console.log("user synced with backend", data?.name);
        },
      });
    }

    if (!isSignedIn && hasSynced.current) {
      hasSynced.current = false;
    }
  }, [isSignedIn, user, syncUser, isAuthLoaded, isUserLoaded]);

  return null;
};

export default AuthSync;
