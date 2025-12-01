
export function savePrivateKey(privKey: JsonWebKey){
    return new Promise<void>((resolve, reject)=>{
        const request = indexedDB.open("KeysDB", 1);

        request.onupgradeneeded = () => {
            const db = request.result;
            db.createObjectStore("privateKeys", {keyPath: "id"});
        };

        request.onsuccess = () => {
            const db = request.result;
            const tx = db.transaction("privateKeys", "readwrite");
            const store = tx.objectStore("privateKeys");

            store.put({id: "privateKey", key: privKey});

            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        };

        request.onerror = () => reject(request.error);
    });

}

export function getPrivateKey(): Promise<JsonWebKey | null>{
    return new Promise ((resolve, reject) => {
        const request = indexedDB.open("KeysDB", 1);

        request.onsuccess = () => {
            const db = request.result;
            const tx = db.transaction("privateKeys", "readonly");
            const store = tx.objectStore("privateKeys");

            const getRequest = store.get("privateKey");
            getRequest.onsuccess = () => resolve(getRequest.result?.key || null);
            getRequest.onerror = () => reject(getRequest.error);
        }

        request.onerror = () => reject(request.error);
    });
}
