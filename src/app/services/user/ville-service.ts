import { Injectable } from '@angular/core';
import { DataService } from '../data/data-service';
import { environement } from '../../environnement/environnement';

@Injectable({
  providedIn: 'root'
})
export class VilleService extends DataService {
  
  override url:string ='';

  private API_ENDPOINT_EXTENSION_GET_ALL : String = 'villes';
  private API_ENDPOINT_EXTENSION_POST : String = '';
  private API_ENDPOINT_EXTENSION_DELETE : String = '';
  private API_ENDPOINT_EXTENSION_PUT : String = '';

  constructor() { 
    super();
  }
  public override getUrlGetAll(){
    this.url = environement.apiUrl + this.API_ENDPOINT_EXTENSION_GET_ALL;
  }

  public getAllVilles(){
    this.getUrlGetAll();
    let resp = this.getAll(this.url);
    return new Promise((resolve, reject) => {
      resp.subscribe({
        next: (response) => {
          resolve(response);
        },
        error: (error) => {
          alert ('Erreur lors du chargement des villes');
          reject(error);
        },
        complete: () => { console.log('Completed!') }
      });
    });
  }
  }
