import { Category } from "../utils/memo.utils";

export class Memo {
    id: string = "";
    name: string = "Monster";
    niveau: number = 60;
    type: Category = Category.JAVA;
    question: string = "";
    reponse: string = "";
    majDate: number = 0;
    isVisible: boolean = true;
    categorie: string = '';
    
    copy(): Memo {
        return Object.assign(new Memo(), this)
    }

    updateNiveau(note: number): void {
        this.niveau = this.niveau + note;
        if(this.niveau < 0) {
            this.niveau = 0;
        } else if (this.niveau > 20) {
            this.niveau = 20;
        }
    }
}