import { getPrivateKey } from "./cryptoStorage"

export default async function derivateKey(publicKey: JsonWebKey) {
    try {
        const publicKeyB = await crypto.subtle.importKey(
            "jwk",
            publicKey,
            {
                name: "ECDH",
                namedCurve: "P-256"
            },
            true,
            []
        );

        const privateKeyJwk = await getPrivateKey();
        if (!privateKeyJwk) throw new Error("No se encontró clave privada");

        const privateKey = await crypto.subtle.importKey(
            "jwk",
            privateKeyJwk,
            {
                name: "ECDH",
                namedCurve: "P-256"
            },
            true,
            ["deriveKey"]
        );

        const sharedKey = await crypto.subtle.deriveKey(
            {
                name: "ECDH",
                public: publicKeyB,
            },
            privateKey,
            {
                name: "AES-GCM",
                length: 256,
            },
            true,
            ["encrypt", "decrypt"]
        );

        return sharedKey;
    } catch (err) {
        console.error(err);
        return null;
    }
}
