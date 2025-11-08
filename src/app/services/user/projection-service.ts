import { Injectable } from '@angular/core';
import { DataService } from '../data/data-service';
import { environement } from '../../environnement/environnement';

@Injectable({
  providedIn: 'root'
})
export class ProjectionService extends DataService{

  override url: string ='';

  private API_ENDPOINT_EXTENSION_GET_ALL : String = 'projections';
  private API_ENDPOINT_EXTENSION_GET_PROJECTION_SALLE_ID : String = 'salle/projections';
  private API_ENDPOINT_EXTENSION_POST : String = '';
  private API_ENDPOINT_EXTENSION_DELETE : String = '';
  private API_ENDPOINT_EXTENSION_PUT : String = '';
  

  constructor() { 
    super();
  }  
  public override getUrlGetAll(){
    this.url = environement.apiUrl + this.API_ENDPOINT_EXTENSION_GET_ALL;
  }

  public override getUrlGet(){
    this.url = environement.apiUrl + this.API_ENDPOINT_EXTENSION_GET_PROJECTION_SALLE_ID;
  }

  public getProjectionsBySalle(salleId: number){
    this.getUrlGet();
    let resp = this.get(this.url, salleId);
    return new Promise((resolve, reject) => {
      resp.subscribe({
        next: (response) => {
          resolve(response);
        },
        error: (error) => {
          alert ('Erreur lors du chargement des projections pour la salle ' + salleId);
          reject(error);
        },
        complete: () => { console.log('Completed!') }
      });
    });
  }

  public getAllProjections(){
    this.getUrlGetAll();
    let resp = this.getAll(this.url);
    return new Promise((resolve, reject) => {
      resp.subscribe({
        next: (response) => {
          resolve(response);
        },
        error: (error) => {
          alert ('Erreur lors du chargement des projections');
          reject(error);
        },
        complete: () => { console.log('Completed!') }
      });
    });
  }
}
