import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Button, Card, HelperText, Text, TextInput } from 'react-native-paper';
import { useAuthService } from '../services/useAuthService';
export default function PageRecuperarSenha({ navigation }) {
    const { recuperarSenha } = useAuthService();
    const [email, setEmail] = useState('');
    const [erro, setErro] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [loading, setLoading] = useState(false);
    const enviar = async () => {
        setErro('');
        setMensagem('');
        setLoading(true);
        try {
            await recuperarSenha(email);
            setMensagem('Se o e-mail estiver cadastrado, você receberá as instruções de redefinição.');
        }
        catch (error) {
            setErro(error instanceof Error ? error.message : 'Não foi possível enviar o e-mail.');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx(ScrollView, { contentContainerStyle: styles.container, keyboardShouldPersistTaps: "handled", children: _jsx(Card, { style: styles.card, children: _jsxs(Card.Content, { children: [_jsx(Text, { variant: "headlineSmall", style: styles.title, children: "Redefinir senha" }), _jsx(TextInput, { label: "E-mail", mode: "outlined", keyboardType: "email-address", autoCapitalize: "none", value: email, onChangeText: setEmail, style: styles.input }), _jsx(HelperText, { type: "error", visible: Boolean(erro), children: erro }), _jsx(HelperText, { type: "info", visible: Boolean(mensagem), children: mensagem }), _jsx(Button, { mode: "contained", loading: loading, disabled: loading, onPress: enviar, children: "Enviar instru\u00E7\u00F5es" }), _jsx(Button, { onPress: () => navigation.navigate('Login'), children: "Voltar para o login" })] }) }) }));
}
const styles = StyleSheet.create({
    container: { flexGrow: 1, justifyContent: 'center', padding: 20 },
    card: { width: '100%', maxWidth: 480, alignSelf: 'center' },
    title: { marginBottom: 20 },
    input: { marginBottom: 12 },
});
