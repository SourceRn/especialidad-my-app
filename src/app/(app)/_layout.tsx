import { Href, Redirect, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { getToken } from '../../utils/tokenStorage';

export default function AppLayout() {
    const [checking, setChecking] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        (
            async () => {
                const token = await getToken();
                setIsLoggedIn(!!token);
                setChecking(false);
            }
        )();
    }, []);

    if(checking) {
        return (
            <View>
                <ActivityIndicator size="large"/>
            </View>
        )
    }

    if(!isLoggedIn) {
        return <Redirect href={"/(auth)/login" as Href}/>
    }

    return (
    <Stack>
      <Stack.Screen name='index' options={{title: 'Tarjetas'}}/>
      <Stack.Screen name='detail' options={{title: 'Detalle'}}/>
    </Stack>
  );
}
