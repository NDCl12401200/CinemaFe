import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DataService } from '../data/data-service';
import { environement } from '../../environnement/environnement';

@Injectable({ providedIn: 'root' })
export class FilmService extends DataService{
  override url: string = '';

  private API_ENDPOINT_EXTENSION_GET_IMAGE : String = 'imageFilm/'; 
  constructor(private http: HttpClient) {
    super();
  } 

  public override getUrlGet(){
    this.url = environement.apiUrl + this.API_ENDPOINT_EXTENSION_GET_IMAGE;
  }
  
}
