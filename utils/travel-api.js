import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { AppState, Platform } from "react-native";

const supabaseUrl = "https://tqychagidgwrrecvmoin.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxeWNoYWdpZGd3cnJlY3Ztb2luIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5MDAyNTMsImV4cCI6MjA4NjQ3NjI1M30.9LGH2NNBEbnK3C49ufkPmeYW4XmxBlIJNgLcEF4Kwyc"

export const supabase =createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        ...(Platform.OS !== "web" ? {storage: AsyncStorage} : {}),
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
        
       
    }
})

if (Platform.OS !== "web") {
    AppState.addEventListener("change", (state) => {
        if (state === "active") {
            supabase.auth.startAutoRefresh()
        } else {
            supabase.auth.stopAutoRefresh()
        }
    })
}
