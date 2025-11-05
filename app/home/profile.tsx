import { StyleSheet, Image, Platform, View, Pressable } from 'react-native';
import ParallaxScrollView from '@/components/ParallaxScrollViewProfile';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Link, useRouter } from 'expo-router';
import useLoginStore from '../state';

export default function TabTwoScreen() {
    const { profile, logout } = useLoginStore()
    const router = useRouter()

    function deconnecter() {
        logout(router)
    }
    return (
        <ParallaxScrollView
            headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
            headerImage={<Image source={require('@/assets/images/header.png')} style={{ width: '100%', height: 250 }} />}>
            <ThemedView style={styles.titleContainer}>
                <ThemedText type="title"
                >
                    {profile.firstname} {profile.lastname}
                </ThemedText>
            </ThemedView>
            <View
                style={{
                    backgroundColor: '#ddf5ec60',
                    padding: 10,
                }}
            >

                <ThemedText style={{
                    color: '#33b285',
                    textAlign: 'center'
                }}>{profile.role}</ThemedText>
            </View>


            <Pressable
                onPress={deconnecter}
            >

                <View
                    style={{
                        padding: 10,
                        borderRadius: 999,
                        backgroundColor: '#e1978f14',
                        width: '100%'
                    }}
                >
                    <ThemedText style={{
                        color: '#dc0808',
                        textAlign: 'center',
                        marginHorizontal: 'auto',
                        width: "100%",

                    }}>
                        Se Deconnecter
                    </ThemedText>
                </View>
            </Pressable>
        </ParallaxScrollView>
    );
}

const styles = StyleSheet.create({
    headerImage: {
        color: '#808080',
        bottom: -90,
        left: -35,
        position: 'absolute',
    },
    titleContainer: {
        flexDirection: 'row',
        gap: 8,
    },
});
