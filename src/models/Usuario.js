import { Timestamp, } from 'firebase/firestore';
export class Usuario {
    constructor(uid, nome, email, telefone, criadoEm = new Date()) {
        this.uid = uid;
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.criadoEm = criadoEm;
    }
}
export const usuarioConverter = {
    toFirestore(usuario) {
        return {
            nome: usuario.nome,
            email: usuario.email,
            telefone: usuario.telefone,
            criadoEm: usuario.criadoEm,
        };
    },
    fromFirestore(snapshot, options) {
        const data = snapshot.data(options);
        return new Usuario(snapshot.id, data.nome, data.email, data.telefone, data.criadoEm instanceof Timestamp ? data.criadoEm.toDate() : data.criadoEm);
    },
};
