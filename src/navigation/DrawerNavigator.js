import { jsx as _jsx } from "react/jsx-runtime";
import { Button } from 'react-native-paper';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase-init';
import PagePerfil from '../screens/PagePerfil';
const Drawer = createDrawerNavigator();
export default function DrawerNavigator() {
    return (_jsx(Drawer.Navigator, { screenOptions: {
            headerRight: () => (_jsx(Button, { compact: true, onPress: () => signOut(auth), children: "Sair" })),
        }, children: _jsx(Drawer.Screen, { name: "Perfil", component: PagePerfil }) }));
}
