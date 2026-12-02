import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { login } from '../../utils/auth';
import { saveToken } from '../../utils/tokenStorage';

export default function LoginScreen() {
    const [username, setUsername] = useState('');
    const [password, setPassowrd] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();



    const handleLogin = async () => {

        if(!username || !password) {
            Alert.alert('Error', 'Completa todos los campos');
            return;
        }

        try{
            setLoading(true);
            const token = await login(username, password);
            await saveToken(token);
            router.replace('/(app)');
        } catch(error){
            Alert.alert('Error', 'Credenciales Invalidas');
        } finally {
            setLoading(false);
        }
    };


    return(
        <View style={styles.container}>
            <Text style={styles.title}>Iniciar Sesion</Text>

            <TextInput 
                placeholder='Usuario'
                value={username}
                onChangeText={setUsername}
                autoCapitalize='none'
                style={styles.input}
                editable={!loading}
            />
            <TextInput 
                placeholder='Contraseña'
                value={password}
                onChangeText={setPassowrd}
                secureTextEntry
                style={styles.input}
                editable={!loading}
            />
            <Pressable
                onPress={handleLogin}
                disabled={loading}
                style={[styles.button, loading && styles.buttonDisabled]}
            >
                {
                    loading ? (
                        <ActivityIndicator color="#fff"/>
                    ) : (
                        <Text style={styles.buttonText}>Entrar</Text>
                    )
                }
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        justifyContent: 'center', 
        padding: 24,
        backgroundColor: '#FFFFFF',
    },
    input: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        width: '100%',
        backgroundColor: '#F9F9F9',
        fontSize: 16,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1A1A1A',
        textAlign: 'center',
        marginBottom: 40,
    },
    button: {
        backgroundColor: '#007AFF', // Azul clásico
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 8,
        elevation: 2, // Sombra suave en Android
        shadowColor: '#000', // Sombra suave en iOS/Web
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    buttonDisabled: {
        backgroundColor: '#A0CFFF', // Azul más claro para denotar inactividad
        elevation: 0,
        shadowOpacity: 0,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
});