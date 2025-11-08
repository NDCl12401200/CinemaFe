import { HttpClient } from "@angular/common/http";
import { inject } from "@angular/core/primitives/di";
import { catchError, Observable, throwError } from "rxjs";


export abstract class DataService {
  url : string = '';

  constructor() { }

  private readonly httpClient = inject(HttpClient);

  public getUrlGetAll(){ }
  
  public getUrlGet() {
   }

  public getUrlCreate() { }

  public getUrlDelete() { }

  public getUrlUpdate() { }
  
  public generalErrorHandler(error: any, caught: Observable<any>): Observable<any> {
    console.log('An error occurred', error);
    return throwError(error);
  } 

  public getAll(url: string): Observable<any> {
    return this.httpClient.get(url)
        .pipe((catchError((err: any, caught: Observable<any>) => {
            return throwError(this.generalErrorHandler(err, caught))
        })))
  }

  public get(url: string, id: number): Observable<any> {
    return this.httpClient.get(url + '/' + id)
        .pipe((catchError((err: any, caught: Observable<any>) => {
            return throwError(this.generalErrorHandler(err, caught))
        })));}
}
