import React, { useState } from "react";
import { View, Text, Pressable, Alert, ActivityIndicator, StyleSheet} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import useAuth from "../../hooks/useAuth";

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const [loading, setLoading] = useState(false);

    const handleLogOut = () => {
        Alert.alert("Logout", "Are you sure you want to logout?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Logout",
                style: "destructive",
                onPress: async () => {
                    try {
                        setLoading(true);
                        await logout();
                    } catch (error) {
                        Alert.alert("Error", "Unable to logout");
                    } finally {
                        setLoading(false);
                    }
                },
            },
        ]);
    };

    return (
        <View style={style.container}>
            <Text style={style.heading}>My Profile</Text>

            <View style={style.profileCard}>
                <View style={style.avatar}>
                    <Ionicons name="person" size={45} color="#176B4A" />
                </View>
                <Text style={style.name}>{user?.name || "User"}</Text>
                <View style={style.roleBadge}>
                    <Text style={style.roleText}>{user?.role || "User"}</Text>
                </View>
            </View>

            <View style={style.infoCard}>
                <View style={style.infoRow}>
                    <Ionicons name="person-outline" size={22} color="#176B4A" />
                    <View>
                        <Text style={style.label}>Full Name</Text>
                        <Text style={style.value}>{user?.name || "N/A"}</Text>
                    </View>
                </View>

                <View style={style.seperator} />

                <View style={style.infoRow}>
                    <Ionicons name="mail-outline" size={22} color="#176B4A" />
                    <View>
                        <Text style={style.label}>Email Address</Text>
                        <Text style={style.value}>{user?.email || "N/A"}</Text>
                    </View>
                </View>

                <View style={style.seperator} />

                <View style={style.infoRow}>
                    <Ionicons name="bookmark-outline" size={22} color="#176B4A" />
                    <View>
                        <Text style={style.label}>Saved Courses</Text>
                        <Text style={style.value}>{user?.savedCourses?.length || 0} Courses</Text>
                    </View>
                </View>
            </View>

            <Pressable style={style.logoutButton} onPress={handleLogOut} disabled={loading}>
                {loading ? <ActivityIndicator color="#FFF" /> : <><Ionicons name="log-out-outline" size={21} color="#FFF" /><Text style={style.logoutText}>Logout</Text></>}
            </Pressable>
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F7F6",
        padding: 22,
        paddingTop: 55,
    },

    heading: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#172B24",
        marginBottom: 25,
    },

    profileCard: {
        backgroundColor: "#FFF",
        borderRadius: 15,
        padding: 25,
        alignItems: "center",
        elevation: 2,
    },

    avatar: {
        width: 85,
        height: 85,
        borderRadius: 50,
        backgroundColor: "#E6F3ED",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },

    name: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#172B24",
    },

    roleBadge: {
        backgroundColor: "#E6F3ED",
        paddingHorizontal: 15,
        paddingVertical: 6,
        borderRadius: 20,
        marginTop: 12,
    },

    roleText: {
        color: "#176B4A",
        fontWeight: "600",
    },

    infoCard: {
        backgroundColor: "#FFF",
        borderRadius: 15,
        padding: 20,
        marginTop: 20,
    },

    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
        paddingVertical: 10,
    },

    label: {
        fontSize: 12,
        color: "#888",
    },

    value: {
        fontSize: 15,
        fontWeight: "600",
        color: "#333",
        marginTop: 4,
    },

    seperator: {
        height: 1,
        backgroundColor: "#EEE",
        marginVertical: 8,
    },

    logoutButton: {
        height: 52,
        backgroundColor: "#D93636",
        borderRadius: 10,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
        marginTop: 25,
    },

    logoutText: {
        color: "#FFF",
        fontWeight: "bold",
        fontSize: 15,
    },
});
