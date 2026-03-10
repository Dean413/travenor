import * as LocalAuthentication from "expo-local-authentication";
import useAuthStore from "./auth-store";
import { supabase } from "./travel-api";

const authenticateUser = async () => {
  const { setUser, fetchProfile } = useAuthStore.getState();

  const hasHardware = await LocalAuthentication.hasHardwareAsync();
  if (!hasHardware) return { success: false };

  const enrolled = await LocalAuthentication.isEnrolledAsync();
  if (!enrolled) return { success: false };

  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: "Login with Fingerprint",
  });

  if (!result.success) return result;

  // Restore Supabase session
  const { data } = await supabase.auth.getSession();
  const user = data?.session?.user;
  console.log(user)

  if (user) {
    setUser(user);
    await fetchProfile(user.id);
  }

  return result;
};



export default authenticateUser;