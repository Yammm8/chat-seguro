
function openKeyDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open("KeysDB", 1);

        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains("privateKeys")) {
                db.createObjectStore("privateKeys", { keyPath: "id" });
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

export async function savePrivateKey(privKey: JsonWebKey) {
    const db = await openKeyDB();
    const tx = db.transaction("privateKeys", "readwrite");
    const store = tx.objectStore("privateKeys");
    
    store.put({ id: "privateKey", key: privKey });
    
    return new Promise<void>((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

export async function getPrivateKey(): Promise<JsonWebKey | null> {
    const db = await openKeyDB();
    
    if (!db.objectStoreNames.contains("privateKeys")) {
        return null;
    }
    
    const tx = db.transaction("privateKeys", "readonly");
    const store = tx.objectStore("privateKeys");
    const getRequest = store.get("privateKey");
    
    return new Promise((resolve, reject) => {
        getRequest.onsuccess = () => resolve(getRequest.result?.key || null);
        getRequest.onerror = () => reject(getRequest.error);
    });
}

export function savePrivateSignatureKey(privKey: JsonWebKey) {
    return new Promise<void>((resolve, reject) => {
        openKeyDB().then(db => {
            const tx = db.transaction("privateKeys", "readwrite");
            const store = tx.objectStore("privateKeys");
            
            store.put({ id: "signaturePrivateKey", key: privKey });
            
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    });
}

export function getPrivateSignatureKey(): Promise<JsonWebKey | null> {
    return openKeyDB().then(db => {
        if (!db.objectStoreNames.contains("privateKeys")) {
            return null;
        }
        
        const tx = db.transaction("privateKeys", "readonly");
        const store = tx.objectStore("privateKeys");
        const getRequest = store.get("signaturePrivateKey");
        
        return new Promise((resolve, reject) => {
            getRequest.onsuccess = () => resolve(getRequest.result?.key || null);
            getRequest.onerror = () => reject(getRequest.error);
        });
    });
}