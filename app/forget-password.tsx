import { Image, View, Text, TextInput, Button, StyleSheet, SafeAreaView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
    useSharedValue,
    withTiming,
    useAnimatedStyle,
    Easing,
} from 'react-native-reanimated';
import { Link, useRouter } from 'expo-router';
import { ExternalLink } from '@/components/ExternalLink';
import { TabBarIcon } from '@/components/navigation/TabBarIcon';

export default function ForgetPassword() {
    const randomWidth = useSharedValue(10);

    const config = {
        duration: 500,
        easing: Easing.bezier(0.5, 0.01, 0, 1),
    };

    const style = useAnimatedStyle(() => {
        return {
            width: withTiming(randomWidth.value, config),
        };
    });


    return (
        <ThemedView style={styles.container}>

            <LinearGradient
                colors={['#4fb591', '#fff']}
                style={styles.background}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >

                <Link href={'/'}
                    style={{
                        position: 'absolute',
                        left: 50,
                        top: 60,
                        backgroundColor: '#ffffffd0',
                        color: '#0e543c',
                        paddingVertical: 5,
                        paddingHorizontal: 10,
                        borderRadius: 10
                    }}
                >
                    Retour</Link>

                <ThemedText style={styles.headertext} type="title">Mot de passe oublié</ThemedText>


                <Link href='/forget-password'
                    style={
                        {
                            marginVertical: 10
                        }
                    }
                >Veuillez contacter le technicien </Link>

                <View style={{
                    display: 'flex',
                    gap: 10,
                    marginVertical: 20
                }}>


                    <ExternalLink href='tel:212708203486'>
                        <View style={styles.input}>
                            <TabBarIcon
                                name='call'
                                style={{
                                    color: '#fff'
                                }}
                            />

                            <Text
                                style={{
                                    color: 'white'
                                }}
                            >Appeler le technicien
                            </Text>
                        </View>
                    </ExternalLink>
                    <ExternalLink href='mailto:benbouz@gmail.com' >
                        <View style={styles.input}>
                            <TabBarIcon
                                name='send'
                                style={{
                                    color: '#fff'
                                }}
                            />

                            <Text
                                style={{
                                    color: 'white'
                                }}
                            >Envoyer un email
                            </Text>
                        </View>
                    </ExternalLink>
                </View>

                <Links />

            </LinearGradient>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    box: {
        width: 100,
        height: 80,
        backgroundColor: 'black',
        margin: 30,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
        padding: 50,
    },
    reactLogo: {
        height: 130,
        width: 130,
        marginBottom: 20,
    },
    formContainer: {
        width: '100%',
        padding: 20,
        borderRadius: 8,
        backgroundColor: 'transparent',
    },
    headertext: {
        fontSize: 25,
        fontWeight: 'condensed',
        letterSpacing: -1,
        marginVertical: 20

    },
    input: {
        width: 270,
        borderColor: 'transparent',
        borderWidth: 1,
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: '#1db0ae',
        color: '#fff',
        borderRadius: 999,
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center'
    },
    signInButton: {
        marginTop: 20,
        backgroundColor: '#007bff',
        padding: 10,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        color: 'red',
        marginBottom: 10,
    },
    submittedContainer: {
        marginTop: 20,
        padding: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 5,
    },
    submittedTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
});



function Links() {

    const links = [
        {
            href: '/home',
            title: 'Home Page'
        }
    ]
    return (
        <View style={{
            display: 'flex',
            gap: 10,
            marginVertical: 20
        }}>
        </View>
    )
}