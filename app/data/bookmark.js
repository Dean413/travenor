import { useEffect, useState } from "react"
import { Alert } from "react-native"
import useAuthStore from "../../utils/auth-store"
import { supabase } from "../../utils/travel-api"

const useBookmarks = () => {
    const [bookmarks, setBookmarks] = useState([])
    const [loading, setLoading] = useState(false)
    const {user} = useAuthStore()
    const fetchBookmarks = async () => {
        const userId = user?.id
        try {
            setLoading(true)
            const {data, error} = await supabase.from("bookmarks").select("*").eq("user_id", userId)
            if (error) {
                Alert.alert("Error fetching", error.message)
                return
            }
            setBookmarks(data || [])
        } catch (error) {
            Alert.alert("error", error)   
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchBookmarks()
    }, [])

    return {loading, bookmarks, setBookmarks, fetchBookmarks}
}

export default useBookmarks