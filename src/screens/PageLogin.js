import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, HelperText, Text, TextInput } from 'react-native-paper';
import { useAuthService } from '../services/useAuthService';
export default function PageLogin({ navigation }) {
    const { loginEmailSenha } = useAuthService();
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [loading, setLoading] = useState(false);
    const entrar = async () => {
        setErro('');
        setLoading(true);
        try {
            await loginEmailSenha(email, senha);
        }
        catch (error) {
            const firebaseCode = error && typeof error === 'object' && 'code' in error
                ? error.code
                : '';
            if (['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found'].includes(firebaseCode)) {
                setErro('E-mail ou senha incorretos. Confira os dados ou use “Esqueci a senha”. Se ainda não tem conta, crie uma e confirme o e-mail.');
            }
            else {
                setErro(error instanceof Error ? error.message : 'Não foi possível entrar.');
            }
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx(ScrollView, { contentContainerStyle: styles.container, keyboardShouldPersistTaps: "handled", children: _jsx(Card, { style: styles.card, children: _jsxs(Card.Content, { children: [_jsx(Text, { variant: "headlineSmall", style: styles.title, children: "Acesse sua conta" }), _jsx(TextInput, { label: "E-mail", mode: "outlined", keyboardType: "email-address", autoCapitalize: "none", autoComplete: "email", value: email, onChangeText: setEmail, style: styles.input }), _jsx(TextInput, { label: "Senha", mode: "outlined", secureTextEntry: true, autoComplete: "password", value: senha, onChangeText: setSenha, style: styles.input }), _jsx(HelperText, { type: "error", visible: Boolean(erro), children: erro }), _jsx(Button, { mode: "contained", loading: loading, disabled: loading, onPress: entrar, children: "Entrar" }), _jsxs(View, { style: styles.actions, children: [_jsx(Button, { onPress: () => navigation.navigate('Cadastro'), children: "Criar conta" }), _jsx(Button, { onPress: () => navigation.navigate('RecuperarSenha'), children: "Esqueci a senha" })] })] }) }) }));
}
const styles = StyleSheet.create({
    container: { flexGrow: 1, justifyContent: 'center', padding: 20 },
    card: { width: '100%', maxWidth: 480, alignSelf: 'center' },
    title: { marginBottom: 20 },
    input: { marginBottom: 12 },
    actions: { marginTop: 8 },
});
