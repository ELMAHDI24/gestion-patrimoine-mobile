import { Image, View, Text, TextInput, Button, StyleSheet, SafeAreaView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { LinearGradient } from 'expo-linear-gradient';
import { useForm, Controller } from 'react-hook-form';
import { Link, useRouter } from 'expo-router';
import useLoginStore from './state';

export default function LoginPage() {
    const { control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            login: '',
            password: '',
        }
    });
    const router = useRouter()

    const { login, isLoading, isLoggedIn, error } = useLoginStore()




    const onSubmit = async (data: {
        login: string
        password: string
    }) => {
        const isLoggedIn = await login(data)
        if (isLoggedIn) router.push('/home')
    };

    return (
        <View style={styles.container}>

            <LinearGradient
                colors={['#84f7ce', '#fff']}
                style={styles.background}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <Image
                    source={require('@/assets/images/mekka-logo.png')}
                    style={styles.reactLogo}
                    resizeMode="contain" // Instead of objectFit
                />
                <ThemedText style={styles.headertext} type="title">Gestion Patrimoine</ThemedText>



                {
                    error && <Text style={styles.errorText}>
                        {error}
                    </Text>
                }
                <SafeAreaView>
                    <View style={styles.formContainer}>


                        {/* Email Field */}
                        <Controller
                            control={control}
                            name="login"
                            rules={{
                                required: 'Vous devez entrer votre login',
                            }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    style={styles.input}
                                    placeholder="Login"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    keyboardType="default" />
                            )}
                        />
                        {errors.login && <Text style={styles.errorText}>{errors.login.message}</Text>}

                        {/* password Field */}
                        <Controller
                            control={control}
                            name="password"
                            rules={{ required: 'Vous devez entrer votre mot de passe' }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    secureTextEntry={true}
                                    style={styles.input}
                                    placeholder="Votre mot de passe"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}

                        {/* Submit Button */}
                        <TouchableOpacity style={{
                            backgroundColor: '#1db0ae',
                            borderRadius: 999,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: 10,
                            marginTop: 10,
                        }}

                            onPress={handleSubmit(onSubmit)
                            }

                        >



                            {isLoading ?
                                <ActivityIndicator size="small" color="white" />

                                :
                                <Text style={{
                                    color: 'white'
                                }}>
                                    Se Connecter
                                </Text>
                            }
                        </TouchableOpacity>

                    </View>
                </SafeAreaView>

                <Link href='/forget-password' style={{
                    textDecorationLine: 'underline',
                    color: '#168987'
                }}>Avez-vous oublié votre mot de passe ?</Link>


            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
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
        backgroundColor: '#fff',
        borderRadius: 999,
        marginBottom: 10,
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
