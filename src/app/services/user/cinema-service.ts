import { Injectable } from '@angular/core';
import { DataService } from '../data/data-service';
import { environement } from '../../environnement/environnement';

@Injectable({
  providedIn: 'root'
})
export class CinemaService extends DataService{
  override url:string ='';

  private API_ENDPOINT_EXTENSION_GET_ALL : String = 'cinemas';
  private API_ENDPOINT_EXTENSION_GET_ID : String = 'cinema';
  private API_ENDPOINT_EXTENSION_POST : String = '';
  private API_ENDPOINT_EXTENSION_DELETE : String = '';
  private API_ENDPOINT_EXTENSION_PUT : String = '';
  constructor() { 
    super();
  } 
  public override getUrlGetAll(){
    this.url = environement.apiUrl + this.API_ENDPOINT_EXTENSION_GET_ALL;
  }
  public override getUrlGet() {
    this.url = environement.apiUrl + this.API_ENDPOINT_EXTENSION_GET_ID;
  }
  public getAllCinemasByVille(villeId: number){
    this.getUrlGetAll();
    let resp = this.getAll(this.url + "/byVille/" + villeId);
    return new Promise((resolve, reject) => {
      resp.subscribe({
        next: (response) => {
          resolve(response);
        },
        error: (error) => {
          alert ('Erreur lors du chargement des cinémas');
          reject(error);
        },
        complete: () => { console.log('Completed!') }
      });
    });
  }

  public getSallesByCinema(cinemaId: number){
    this.getUrlGet();
    let resp = this.get(this.url, cinemaId);
    return new Promise((resolve, reject) => {
      resp.subscribe({
        next: (response) => {
          resolve(response);
        },
        error: (error) => {
          alert ('Erreur lors du chargement du cinéma');
          reject(error);
        },
        complete: () => { console.log('Completed!') }
      });
    });}
  }
