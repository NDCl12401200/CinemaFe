import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { VilleService } from '../services/user/ville-service';
import { CinemaService } from '../services/user/cinema-service';
import { ProjectionService } from '../services/user/projection-service';
import { FilmService } from '../services/user/film-service';

export class VilleElement {

  constructor(public id: number,
    public nom: string,
    public longitude: number,
    public latitude: number,
    public altitude: number,
    public cinemaDtoList: CinemaElement[]) {}
}

export class CinemaElement {

  constructor( public id: number,
              public name: string,
              public longitude: number,
              public latitude: number,
              public altitude: number,
              public salleDtoList: SalleElement[] ) {
  }
}

export class ProjectionElement {

  constructor( public id: number,
               public date: Date,
               public prix: number,
               public filmDto: FilmElement,
               public salleDto: SalleElement,
                public seanceDto: SeanceElement,
                public ticketDtos: TicketElement[]
               ) {
  }
}

export class SalleElement {
  
  constructor( public id: number,
  public name: string,
  public nombrePlaces: number,
  public imageId: number | null = null) {}
}

export class FilmElement {
  constructor( public id: number,
               public titre: string,
               public duree: number,
               public realisateur: string,
               public description: string,
                public photo: string) {}
}

export class SeanceElement {
  constructor( public id: number,
               public heure: string) {}
}

export class TicketElement {
  constructor( public id: number,
               public nomClient: string,
               public codeDePayement: number,
               public prix: number,
               public reserve: boolean) {}
}

@Component({
  selector: 'app-cinema',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './cinema.html',
  styleUrl: './cinema.css'
})
export class Cinema implements OnInit {

  public villes: VilleElement[] = [];
  public salles: SalleElement[] = [];
  public projection: ProjectionElement | null = null;
  public selectedVille: VilleElement | null = null;
  imageUrl: string = 'http://localhost:9090/api/imageFilm/';

  constructor(private villeService: VilleService,
     private cinemaService: CinemaService, 
     private projectionService: ProjectionService,
     private filmService: FilmService
    ) { }
  ngOnInit() {
    this.refreshVilles();
} 

async refreshVilles(){
  let reponse = await this.villeService.getAllVilles();
  this.villes = reponse as VilleElement[];
}

onGetCinemas(ville: VilleElement) {
  this.selectedVille = ville;
  console.log(this.selectedVille);
}

async onGetSalles(cinema: CinemaElement) {
  const respSalles = await this.cinemaService.getSallesByCinema(cinema.id);
  this.salles = respSalles as SalleElement[];
  await Promise.all(
    this.salles.map(async (salle) => {
      const respProj = await this.projectionService.getProjectionsBySalle(salle.id);
      const projections = respProj as ProjectionElement[];
      const first = projections?.[0];
      salle.imageId = first?.filmDto?.id ?? null;
      //this.imageUrl = 'http://localhost:9090/api/imageFilm/' + salle.imageId;
    })
  );
}

}
