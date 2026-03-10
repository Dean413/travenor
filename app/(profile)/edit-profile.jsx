
import { decode } from "base64-arraybuffer";
import { File } from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BackButton from "../../components/back-button";
import Input from "../../components/input";
import useAuthStore from "../../utils/auth-store";
import { supabase } from "../../utils/travel-api";

const EditProfile = () => {
  const { profile, setProfile, user } = useAuthStore();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [profilePicCard, setProfilePicCard] = useState(false);
  const [localUrl, setLocalUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (profile) {
      setFirstName(profile?.first_name);
      setLastName(profile?.last_name);
      setEmail(user?.user_metadata?.email);
      setLocalUrl(profile?.profile_pic_url);
    }
  }, [profile]);

  const updateProfile = async () => {
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ first_name: firstName, last_name: lastName })
        .eq("id", user.id);

      if (error) {
        Alert.alert("Error", "Failed to update profile");
        return;
      }
      setProfile({ ...profile, first_name: firstName, last_name: lastName });
      Alert.alert("Profile updated successfully!");
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Something went wrong");
    }
  };

  const pickAndUploadImage = async () => {
    try {
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert(
          "Permission required",
          "Permission to access the media library is required."
        );
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        mediaTypes: ["images"],
        aspect: [4, 3],
        quality: 1,
        base64: true,
      });

      if (result.canceled) return;

      const file = new File(result.assets[0].uri);
      const info = file.info();

      if (info.size > 1024 * 1024) {
        Alert.alert("Image too large", "Image must be less than 1MB");
        return;
      }

      const asset = result.assets[0];
      setLocalUrl(asset.uri);
      const userId = user.id;
      const filePath = `${userId}/profile.jpeg`;
      const arrayBuffer = decode(asset.base64);
      setLoading(true);

      const { error: uploadError } = await supabase.storage.from("avatars").upload(filePath, arrayBuffer, {
          contentType: asset.mimeType ?? "image/jpeg",
          upsert: true,
        });

      if (uploadError) {
        console.log(uploadError);
        Alert.alert("Upload failed", uploadError.message);
        return;
      }

      const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
      const publicUrlWithRealTimeUpdate = `${data.publicUrl}?t=${Date.now()}`;

      const { error: updateError } = await supabase.from("profiles").update({ profile_pic_url: publicUrlWithRealTimeUpdate }).eq("id", userId);

      if (updateError) {
        console.log(updateError);
        Alert.alert("Failed to save profile picture", updateError.message);
        return;
      }
      setProfile({ ...profile, profile_pic_url: publicUrlWithRealTimeUpdate });
      setLocalUrl(publicUrlWithRealTimeUpdate);
      setProfilePicCard(false);
      Alert.alert("Profile picture updated!");
    } catch (err) {
      console.log(err);
      Alert.alert("Upload failed", "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      {profilePicCard && (
        <>
          <Pressable onPress={() => setProfilePicCard(false)}style={styles.backgroundOverLay}
          />
          <View style={styles.cardContainer}>
            <Text style={{ fontFamily: "sfuidisplay", marginBottom: 40, fontSize: 18 }}>Tap to change Image</Text>
            <Pressable onPress={pickAndUploadImage} style={styles.imageCard}>
              {localUrl ? (
                <Image style={{ borderRadius: 100, width: 200, height: 200 }} source={{ uri: localUrl }}/>) : (
                <Text style={{fontSize: 70, textAlign: "center", fontFamily: "sfuilight", color: "gray"}}>+</Text>
              )}
            </Pressable>
            <View style={{ flexDirection: "row", gap: 12 }}>
              <Pressable onPress={() => setProfilePicCard(false)}>
                <Text style={styles.actions}>Cancel</Text>
              </Pressable>
              
              <Pressable onPress={pickAndUploadImage}>
                <Text style={[styles.actions, {backgroundColor: "green"}]}>{loading ? "Saving..." : "Save"}</Text>
              </Pressable>
            </View>
          </View>
        </>
      )}

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={0}>
        <BackButton action={updateProfile} prop="Edit Profile" propStyle={{ color: "black", fontFamily: "sfuidisplay" }} sideText="Done"/>

        <ScrollView>
          <View style={styles.ProfileImageContainer}>
            <Image source={localUrl ? { uri: localUrl } : profile?.profile_pic_url ? { uri: profile.profile_pic_url } : require("../../assets/images/profile.png")} style={styles.image}/>
            <Text style={{ fontFamily: "sfuimedium", fontSize: 24 }}>
              {profile?.first_name}
            </Text>
            <Pressable onPress={() => setProfilePicCard(true)}>
              <Text style={{ fontFamily: "sfuimedium", fontSize: 16, color: "#FF7029" }}>Change Profile Picture</Text>
            </Pressable>
          </View>

          <View>
            <View>
              <Text style={styles.text}>First Name</Text>
              <Input value={firstName} onChange={(text) => setFirstName(text)} inputStyle={{ color: "black", paddingLeft: 20 }}/>
            </View>

            <View>
              <Text style={styles.text}>Last Name</Text>
              <Input value={lastName} onChange={(text) => setLastName(text)} inputStyle={{ color: "black", paddingLeft: 20 }} />
            </View>

            <View>
              <Text style={styles.text}>Email</Text>
              <Input value={email} inputStyle={{ color: "black", paddingLeft: 20 }} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  ProfileImageContainer: {
    marginVertical: 50,
    alignItems: "center",
  },

  image: {
    width: 96,
    height: 96,
    borderRadius: 100,
  },

  text: {
    fontFamily: "sfuimedium",
    fontSize: 18,
    marginLeft: 20,
    marginBottom: 12,
  },

  cardContainer: {
    position: "absolute",
    top: "30%",
    alignSelf: "center",
    width: "85%",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    zIndex: 100,
    alignItems: "center",
  },

  imageCard: {
    height: 160,
    width: 160,
    borderRadius: 80,
    backgroundColor: "#eee",
    marginBottom: 40,
    justifyContent: "center",
    alignItems: "center"
  },

  backgroundOverLay : {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 99,
  }, 

  actions: {
    fontFamily: "sfuidisplay",
    backgroundColor: "red",
    color: "white",
    padding: 8,
    borderRadius: 12,
    fontSize: 15,
  }
})


