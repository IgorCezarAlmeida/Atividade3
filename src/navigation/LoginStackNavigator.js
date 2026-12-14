import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PageCadastro from '../screens/PageCadastro';
import PageLogin from '../screens/PageLogin';
import PageRecuperarSenha from '../screens/PageRecuperarSenha';
const Stack = createNativeStackNavigator();
export default function LoginStackNavigator() {
    return (_jsxs(Stack.Navigator, { children: [_jsx(Stack.Screen, { name: "Login", component: PageLogin, options: { title: 'Entrar' } }), _jsx(Stack.Screen, { name: "Cadastro", component: PageCadastro, options: { title: 'Criar conta' } }), _jsx(Stack.Screen, { name: "RecuperarSenha", component: PageRecuperarSenha, options: { title: 'Recuperar senha' } })] }));
}
