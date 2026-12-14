import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { onAuthStateChanged } from 'firebase/auth';
import { PaperProvider } from 'react-native-paper';
import { auth } from './firebase-init';
import DrawerNavigator from './navigation/DrawerNavigator';
import LoginStackNavigator from './navigation/LoginStackNavigator';
export default function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        setLoading(false);
    }), []);
    return (_jsx(PaperProvider, { children: loading ? (_jsx(View, { style: styles.loading, children: _jsx(ActivityIndicator, { size: "large" }) })) : (_jsx(NavigationContainer, { children: user ? _jsx(DrawerNavigator, {}) : _jsx(LoginStackNavigator, {}) })) }));
}
const styles = StyleSheet.create({
    loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
