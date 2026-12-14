import { useCallback } from 'react';
import {
  createUserWithEmailAndPassword,
  deleteUser,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { collection, doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase-init';
import { Usuario, usuarioConverter } from '../models/Usuario';

const usuariosCollection = collection(db, 'Usuarios').withConverter(usuarioConverter);

export function useAuthService() {
  const cadastrarEmailSenha = useCallback(async (dados, senha) => {
    const credential = await createUserWithEmailAndPassword(auth, dados.email.trim(), senha);
    const usuario = new Usuario(
      credential.user.uid,
      dados.nome.trim(),
      dados.email.trim(),
      dados.telefone.trim(),
    );

    try {
      await setDoc(doc(usuariosCollection, usuario.uid), usuario);
    } catch (error) {
      try {
        await deleteUser(credential.user);
      } catch (cleanupError) {
        await signOut(auth);
        throw new Error(
          `O Firestore recusou o perfil e não foi possível remover a conta incompleta (${credential.user.email}). Exclua-a em Authentication > Users. ${cleanupError instanceof Error ? cleanupError.message : ''}`,
        );
      }
      throw error;
    }

    return usuario;
  }, []);

  const loginEmailSenha = useCallback(async (email, senha) => {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), senha);
    const usuarioSnapshot = await getDoc(doc(usuariosCollection, credential.user.uid));
    if (!usuarioSnapshot.exists()) {
      await signOut(auth);
      throw new Error('Não foram encontrados os dados deste usuário.');
    }
    return usuarioSnapshot.data();
  }, []);

  const recuperarSenha = useCallback(async (email) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  return { cadastrarEmailSenha, loginEmailSenha, recuperarSenha };
}
