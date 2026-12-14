import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Avatar, Button, Card, List, Text } from 'react-native-paper';
import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase-init';
import { usuarioConverter } from '../models/Usuario';

export default function PagePerfil() {
  const [usuario, setUsuario] = useState(null);
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const uid = auth.currentUser?.uid;
    if (!uid) {
      setErro('Nenhum usuário está autenticado.');
      setLoading(false);
      return;
    }

    getDoc(doc(db, 'Usuarios', uid).withConverter(usuarioConverter))
      .then((snapshot) => {
        if (!snapshot.exists()) {
          throw new Error('Os dados do perfil não foram encontrados.');
        }
        setUsuario(snapshot.data());
      })
      .catch((error) => {
        setErro(error instanceof Error ? error.message : 'Não foi possível carregar o perfil.');
      })
      .finally(() => setLoading(false));
  }, []);

  const iniciais = usuario?.nome
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase() ?? '')
    .join('') || '?';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Avatar.Text size={72} label={iniciais} style={styles.avatar} />
          <Text variant="headlineSmall" style={styles.nome}>
            {loading ? 'Carregando perfil...' : usuario?.nome ?? 'Perfil'}
          </Text>
          {erro ? <Text>{erro}</Text> : null}
          {usuario ? (
            <>
              <List.Item
                title="E-mail"
                description={usuario.email}
                left={(props) => <List.Icon {...props} icon="email-outline" />}
              />
              <List.Item
                title="Telefone"
                description={usuario.telefone}
                left={(props) => <List.Icon {...props} icon="phone-outline" />}
              />
              <List.Item
                title="Membro desde"
                description={usuario.criadoEm.toLocaleDateString()}
                left={(props) => <List.Icon {...props} icon="calendar-outline" />}
              />
            </>
          ) : null}
          <Button mode="outlined" onPress={() => signOut(auth)} style={styles.logout}>
            Sair da conta
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20 },
  card: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  avatar: { alignSelf: 'center', marginBottom: 12 },
  nome: { textAlign: 'center', marginBottom: 12 },
  logout: { marginTop: 16 },
});
