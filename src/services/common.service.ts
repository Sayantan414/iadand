import { Injectable, Inject } from "@angular/core";
// import { MatSnackBar } from '@angular/material/snack-bar';
import { SESSION_STORAGE, StorageService } from "ngx-webstorage-service";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { map } from "rxjs/operators";
import { MatSnackBar } from "@angular/material/snack-bar";
import "rxjs/add/operator/map";
import { throwError } from "rxjs";
import "rxjs/add/operator/catch";

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  // private apiUrl = "http://localhost:4020/api"; //Local API
  //private apiUrl = 'http://64.227.173.61/upvapidev/api';//Dev API
  // private apiUrl = "http://59.97.132.209:4060/api"; //Prod API?
  private apiUrl = "http://10.150.6.15:4060/api"; //Prod API
  // private apiUrl = "http://10.150.50.23:4020/api"; //Prod API
  // private apiUrl = "http://10.150.50.22:4020/api"; //Prod API
  private authorization = "Bearer c2lzeFVQVkF1dGg6aUk1YzAkUzE5TA==";
  //For Sign up Link
  private appUrl = "http://64.227.173.61/#/";
  private appUrlSms = "http%3A%2F%2Fhospital.sisx.in%2F%23%2F";
  private otype = "Company";

  private jsonUrl = "assets/jsons";

  constructor(
    public snakBar: MatSnackBar,
    @Inject(SESSION_STORAGE) private storage: StorageService,
    public http: HttpClient
  ) { }

  /**
   * ***********************************************************************************
   * API URL Functions
   * ***********************************************************************************
   */
  getBaseUrl(): string {
    return this.apiUrl;
  }

  getAuthorization(): string {
    return this.authorization;
  }

  getAppUrl(): string {
    return this.appUrl;
  }

  getAppUrlSms(): string {
    return this.appUrlSms;
  }

  // getClientIpAddress() {
  //   return this.http
  //     .get("https://geolocation-db.com/json/")
  //     .map((response: Response) => response.json())
  //     .catch(this.errorHandler);
  // }
  // errorHandler(error: Response) {
  //   console.log(error);
  //   let message = error["error"]
  //     ? error["error"].error
  //       ? error["error"].error
  //       : error["message"]
  //     : error["message"];

  //   return throwError(
  //     message ||
  //     "Remote server unreachable. Please check your Internet connection."
  //   );
  // }

  /**
   * ***********************************************************************************
   * Local Functions
   * ***********************************************************************************
   */

  findItem(array: any, key: string, value: string): number {
    for (let index = 0; index < array.length; index++) {
      if (array[index][key] === value) {
        return index;
      }
    }
    return -1;
  }

  showSnakBarMessage(
    message: string,
    type: string,
    duration: number,
    action?: string
  ): void {
    this.snakBar.open(message, action, {
      duration: duration,
      panelClass: type,
    });
  }

  /**
   * ***********************************************************************************
   * Local/Session Storage Functions
   * ***********************************************************************************
   */

  setItem(key: string, value: any): void {
    this.storage.set(key, value);
  }

  getItem(key: string): any {
    const value = this.storage.get(key) || undefined;
    return value;
  }

  removeItem(key: string): void {
    this.storage.remove(key);
  }

  removeAll(): void {
    this.storage.clear();
  }

  getRandom(min: number, max: number) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min) + min);
  }

  /**
   * ***********************************************************************************
   * JSON Service Functions
   * ***********************************************************************************
   */
  getCountries(): any {
    return this.http
      .get(this.jsonUrl + "/country.json")
      .pipe(map((response: Response) => response));
  }
  getDefaultRole(): any {
    return this.http
      .get(this.jsonUrl + "/defaultroles.json")
      .pipe(map((response: Response) => response));
  }

  getPrivileges(): any {
    return this.http
      .get(this.jsonUrl + "/privileges.json")
      .pipe(map((response: Response) => response));
  }

  getFeatures(): any {
    return this.http
      .get(this.jsonUrl + "/features.json")
      .pipe(map((response: Response) => response));
  }

  /**
   * ***********************************************************************************
   * Clear all store items
   * ***********************************************************************************
   */

  clearStore(): any {
    /* this.store.dispatch(new ClearAllUser(undefined));
    this.store.dispatch(new ClearAllRole(undefined)); */
  }
}
