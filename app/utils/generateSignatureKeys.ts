import { savePrivateSignatureKey } from "./cryptoStorage";

export default async function generateSignatureKeyPair() {
    try {
        const keyPair = await window.crypto.subtle.generateKey(
            {
                name: "ECDSA",
                namedCurve: "P-256"
            },
            true,
            ["sign", "verify"]
        );

        const privKey = await window.crypto.subtle.exportKey("jwk", keyPair.privateKey);
        const pubKey = await window.crypto.subtle.exportKey("jwk", keyPair.publicKey);

        await savePrivateSignatureKey(privKey);
        return pubKey;
    } catch (err) {
        console.error("Error generando claves de firma:", err);
        return null;
    }
}