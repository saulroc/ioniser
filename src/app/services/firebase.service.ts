import { Firestore, collection, collectionData, query, orderBy, limit, addDoc } from '@angular/fire/firestore';

interface Score {
    username: string,  
    score: number,
    datetime: Date
  }
  
export class FirebaseService {
    public db: Firestore;
    highScores: any;
    
    constructor(firestore: Firestore) {
        this.db = firestore;
        this.highScores = this.getScores();
    }

    createScore(value) {
        if (value.score >= 5) {
            const scores = collection(this.db, 'scores');
            return addDoc(scores, {
                username: value.username,
                score: value.score,
                datetime: new Date()
            });
        }
        
    }

    getScores() {
        
        const scores = collection(this.db, 'scores');
        const topScores = query(scores, orderBy('score', 'desc'), limit(10));
        return collectionData(topScores, { idField: 'id' });
    }

}