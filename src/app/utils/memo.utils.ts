import { Memo } from '../models/memo.model';
export enum Category {
    ANGULAR = "Angular",
    JAVA = "Java",
    SQL = "Sql",
    GENERAL = "General",
    CSS = "Css",
    GIT = "Git"
}

export interface IMemoProperties {
    color: string;
}

//ajout d'un champs catégorie  

export interface MemoCard {
    id?: string;
    categorie?: string;
    name: string;
    niveau: number;
    type: number;
    question: string;
    reponse: string;
    majDate: number;
}

export const MemoTypeProperties: { [key: string]: IMemoProperties } = {
    [Category.ANGULAR]: { color: '#10b981' },
    [Category.JAVA]: { color: '#053c8aff' },
    [Category.SQL]: { color: '#807f85ff' },
    [Category.GENERAL]: { color: '#058f00ff' },
    [Category.CSS]: { color: '#f63b3bff' },
    [Category.GIT]: { color: '#0c0c0cff' },
}


export const DURATIONCYCLEBEGIN: number = 18;
export const DURATIONCYCCLEINPROGRESS: number = 48;
export const DURATIONCYCLEOK: number = 24 * 5;
export const DURATIONCYCLEGOOD: number = 24 * 14;
export const DURATIONCYCLEVERYGOOD: number = 24 * 28;
export const DURATIONCYCLEPERFECT: number = 24 * 60;

export const MAITRISETODEFINE: number = 0;
export const MAITRISEBEGIN: number = 1;
export const MAITRISEINPROGRESS: number = 3;
export const MAITRISEEOK: number = 6;
export const MAITRISEGOOD: number = 9;
export const MAITRISEVERYGOOD: number = 15;
export const MAITRISEPERFECT: number = 18;



export class Utils {
    static mapTypeMemoToMemoCard(type: Category): number {
        switch (type) {
            case Category.GIT:
                return 7
            case Category.CSS:
                return 6
            case Category.ANGULAR:
                return 2
            case Category.JAVA:
                return 3
            case Category.SQL:
                return 4
            case Category.GENERAL:
                return 5
            default:
                return 1
        }
    }

    static mapTypeMemoCardToMemo(type: number): Category {
        switch (type) {
            case 7:
                return Category.GIT
            case 6:
                return Category.CSS            
            case 2:
                return Category.ANGULAR
            case 3:
                return Category.JAVA
            case 4:
                return Category.SQL
            case 5:
                return Category.GENERAL
            default:
                return Category.GENERAL
        }
    }

    static mapMemoToMemoCard(memo: Memo): MemoCard {
        const memoCopy = memo.copy();
        const memoCard: MemoCard = {
            id: memoCopy.id,
            categorie: (memoCopy as any).categorie || '',
            name: memoCopy.name,
            niveau: memo.niveau,
            question: memoCopy.question,
            reponse: memoCopy.reponse,
            type: Utils.mapTypeMemoToMemoCard(memoCopy.type),
            majDate: memo.majDate
        }
        return memoCard;
    }

    static mapMemoCardToMemo(memocard: MemoCard): Memo {
        const memo = new Memo();
        memo.id = memocard.id || '';
        memo.categorie = memocard.categorie || '';
        memo.niveau = memocard.niveau;
        memo.name = memocard.name;
        memo.type = Utils.mapTypeMemoCardToMemo(memocard.type);
        memo.question = memocard.question;
        memo.reponse = memocard.reponse;
        memo.majDate = memocard.majDate;
        memo.isVisible = Utils.isCardVisible(memo);
        return memo;
    }

        static isCardVisible(memo: Memo): boolean {
        if(memo.niveau > MAITRISEPERFECT) {
            if(Date.now() - memo.majDate < this.hourToMs(DURATIONCYCLEVERYGOOD))
                return false;
            else return true;
        } else if(memo.niveau > MAITRISEVERYGOOD) {
            if(Date.now() - memo.majDate < this.hourToMs(DURATIONCYCLEVERYGOOD))
                return false;
            else return true;
        }
        else if(memo.niveau > MAITRISEGOOD) {
            if(Date.now() - memo.majDate < this.hourToMs(DURATIONCYCLEGOOD))
                return false;
            else return true;
        }
        else if(memo.niveau > MAITRISEEOK) {
            if(Date.now() - memo.majDate < this.hourToMs(DURATIONCYCLEOK))
                return false;
            else return true;
        } else if(memo.niveau > MAITRISEINPROGRESS) {
            if(Date.now() - memo.majDate < this.hourToMs(DURATIONCYCCLEINPROGRESS))
                return false;
            else return true;
        } 
        else if (Date.now() - memo.majDate < this.hourToMs(DURATIONCYCLEBEGIN)) {
        return false
        } else {
        return true
        }
  }
  
        static hourToMs(hour: number): number {
            return hour * 3600 * 1000;
        }
}
