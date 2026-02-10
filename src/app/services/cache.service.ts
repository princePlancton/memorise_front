import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CacheService {
  private readonly KEY_SELECTION_CATEGORY = 'mat_select_default_id';
  private readonly KEY_LEVEL = 'mat_select_default_level';

  // Stocke l'ID sélectionné dans le LocalStorage
  public setSelectionCategory(category: string): void {
    localStorage.setItem(this.KEY_SELECTION_CATEGORY, category);
  }

  // Récupère l'ID stocké. Renvoie null si non trouvé.
  public getSelectionCategory(): string | null {
    return localStorage.getItem(this.KEY_SELECTION_CATEGORY);
  }

  public setSelectionLevel(level: number): void {
    localStorage.setItem(this.KEY_LEVEL, level.toString());
  }

  // Récupère l'ID stocké. Renvoie null si non trouvé.
  public getSelectionLevel(): string | null {
    return localStorage.getItem(this.KEY_LEVEL);
  }
}