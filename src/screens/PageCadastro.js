import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Button, Card, HelperText, Text, TextInput } from 'react-native-paper';
import { useAuthService } from '../services/useAuthService';
export default function PageCadastro({ navigation }) {
    const { cadastrarEmailSenha } = useAuthService();
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [loading, setLoading] = useState(false);
    const cadastrar = async () => {
        setErro('');
        setMensagem('');
        if (!nome.trim() || !email.trim() || !telefone.trim() || !senha) {
            setErro('Preencha todos os campos.');
            return;
        }
        setLoading(true);
        try {
            await cadastrarEmailSenha({ nome, email, telefone }, senha);
            setMensagem('Conta criada com sucesso.');
        }
        catch (error) {
            const firebaseCode = error && typeof error === 'object' && 'code' in error
                ? error.code
                : '';
            if (firebaseCode === 'firestore/permission-denied') {
                setErro('O Firestore recusou a gravação do perfil. Publique as regras do arquivo firestore.rules no Firebase Console e tente novamente.');
            }
            else {
                setErro(error instanceof Error ? error.message : 'Não foi possível criar a conta.');
            }
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx(ScrollView, { contentContainerStyle: styles.container, keyboardShouldPersistTaps: "handled", children: _jsx(Card, { style: styles.card, children: _jsxs(Card.Content, { children: [_jsx(Text, { variant: "headlineSmall", style: styles.title, children: "Criar conta" }), _jsx(TextInput, { label: "Nome", mode: "outlined", value: nome, onChangeText: setNome, style: styles.input }), _jsx(TextInput, { label: "E-mail", mode: "outlined", keyboardType: "email-address", autoCapitalize: "none", autoComplete: "email", value: email, onChangeText: setEmail, style: styles.input }), _jsx(TextInput, { label: "Telefone", mode: "outlined", keyboardType: "phone-pad", value: telefone, onChangeText: setTelefone, style: styles.input }), _jsx(TextInput, { label: "Senha", mode: "outlined", secureTextEntry: true, autoComplete: "new-password", value: senha, onChangeText: setSenha, style: styles.input }), _jsx(HelperText, { type: "error", visible: Boolean(erro), children: erro }), _jsx(HelperText, { type: "info", visible: Boolean(mensagem), children: mensagem }), _jsx(Button, { mode: "contained", loading: loading, disabled: loading, onPress: cadastrar, children: "Cadastrar" }), _jsx(Button, { onPress: () => navigation.navigate('Login'), children: "Voltar para o login" })] }) }) }));
}
const styles = StyleSheet.create({
    container: { flexGrow: 1, justifyContent: 'center', padding: 20 },
    card: { width: '100%', maxWidth: 480, alignSelf: 'center' },
    title: { marginBottom: 20 },
    input: { marginBottom: 12 },
});
