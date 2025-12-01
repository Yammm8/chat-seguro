import { savePrivateKey } from "./cryptoStorage";

export default async function generateKeyPair(){
    try{
        const keyPair = await window.crypto.subtle.generateKey(
            {name : "ECDH", namedCurve : "P-256"},
            true,
            ["deriveKey", "deriveBits"]
        )
        const privKey = await window.crypto.subtle.exportKey("jwk", keyPair.privateKey);
        const pubKey = await window.crypto.subtle.exportKey("jwk", keyPair.publicKey);

        savePrivateKey(privKey);
        return pubKey;
    }catch(err){
        console.log("error: ", err)
    }
    
}