import { generateId } from '../../utils/ids';

export class LocalStorageService {
  private static AVATAR_KEY = 'user_avatar';

  static saveAvatar(dataUrl: string): void {
    localStorage.setItem(this.AVATAR_KEY, dataUrl);
  }

  static getAvatar(): string | null {
    return localStorage.getItem(this.AVATAR_KEY);
  }

  static removeAvatar(): void {
    localStorage.removeItem(this.AVATAR_KEY);
  }
}