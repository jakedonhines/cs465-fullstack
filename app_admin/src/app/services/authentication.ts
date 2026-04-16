import { Inject, Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { BROWSER_STORAGE } from "../storage";
import { User } from "../models/user";
import { AuthResponse } from "../models/auth-response";
import { TripData } from "./trip-data";

@Injectable({
  providedIn: 'root',
})
export class Authentication {

  // Set up sotrage and service access
  constructor(@Inject(BROWSER_STORAGE) private storage: Storage, private tripData: TripData, private router: Router) {}

  // Var for authentication response
  authResp: AuthResponse = new AuthResponse();

  // Get Token from Storage provider
  public getToken(): string {
    let out: any;
    out = this.storage.getItem('travlr-token');

    if (!out){
      return '';
    }
    return out;
  }

  // Save Token to Storage provider
  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  // Log out of application and remove the JWT from storage
  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  // Check if user is logged in
  public isLoggedIn(): boolean {
    const token: string = this.getToken();

    if (!token) return false;

    const parts = token.split('.');
    if (parts.length !== 3) return false;

    const payload = JSON.parse(atob(parts[1]));
    return payload.exp > (Date.now() / 1000);
  }

  // Get current user
  public getCurrentUser(): User {
    const token: string = this.getToken();

    if (!token) return {} as User;

    const payload = JSON.parse(atob(token.split('.')[1]));
    const { email, name } = payload;
    return { email, name } as User;
  }

  // Log in method
  public login(user: User, passwd: string): void {
    this.tripData.login(user, passwd).subscribe({
      next: (value: any) => {
        if (value) {
          console.log(value);
          this.saveToken(value);

          if (this.router) {
            this.router.navigate(['']);
          }
        }
      },
      error: (error: any) => {
        console.log ('Error: ' + error);
      }
    });
  }

  // Register method
  public register(user: User, passwd: string): void {
    this.tripData.register(user, passwd).subscribe({
      next: (value: any) => {
        if (value) {
          console.log (value);
          this.saveToken(value);
        }
      },
      error: (error: any) => {
        console.log ('Error: ' + error);
      }
    });
  }

}
