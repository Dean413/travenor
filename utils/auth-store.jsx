// import { supabase } from "@/lib/supabase";
import { create } from "zustand";
import { supabase } from "./travel-api";

const useAuthStore = create((set) => ({
  user: null,
  profile: null,
  destinations: [],
  destinationLoading: false,

  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setDestinations: (destinations) => set({destinations}),
  setDestinationLoading: (destinationLoading) => set({destinationLoading}),


  fetchProfile: async (userId) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (!error) {
      set({ profile: data });
    }
  },

  fetchUser: async () => {
    const {data: {user}, error} = await supabase.auth.getUser()
    if (!error) {
      set({user: user})
    }
  },

  logout: async () => {
  await supabase.auth.signOut()
  set({ user: null, profile: null })
},
 
}));


export default useAuthStore;