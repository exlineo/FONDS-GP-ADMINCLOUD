import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { MediaModel } from '../modeles/media.modele';
import { environment } from '../../../../environments/environment';

@Injectable({
	providedIn: 'root'
})
export class MediaService {

	initMedias: MediaModel[];
	dataStorage: string = environment.apiUrl;

	constructor(private http: HttpClient) {
		this.initMedias = [];
		this.loadAllMedias();
	}

	/**
	 * @method createMedia() - Retourne un obs. d'un create de media
	 * @returns {Observable}
	 */
	createMedia(media: MediaModel): Observable<any> {
		const formData = new FormData();
		formData.append('file', (media as any).file ?? media as any);
		formData.append('prefix', (media as any).prefix ?? 'default');
		return this.http.post(this.dataStorage + '/media', formData);
	}

	/**
	 * @method readMedia() - Retourne un obs. d'un read de media
	 * @returns {Observable}
	 */
	readMedia(idMedia: number): Observable<MediaModel[]> {
		return this.http.get<MediaModel[]>(this.dataStorage + '/media/' + idMedia);
	}

	/**
	 * @method createMedia() - Retourne un obs. d'un update de media
	 * @returns {Observable}
	 */
	updateMedia(media: MediaModel): Observable<any> {
		return this.http.put(this.dataStorage + '/media/' + media._id, media);
	}

	/**
	 * @method createMedia() - Retourne un obs. d'un delete de media
	 * @returns {Observable}
	 */
	deleteMedia(media: MediaModel): Observable<any> {
		return this.http.delete(this.dataStorage + '/media/' + media._id);
	}

	/**
	 * @method readAllMedia() - Retourne un obs. d'un read de tous les medias
	 * @returns {Observable}
	 */
	readAllMedia(): Observable<MediaModel[]> {
		return this.http.get<MediaModel[]>(this.dataStorage + '/media');
	}

	/**
	 * @method loadAllMedias() - Enregistre la liste des médias dans une variables
	 */
	loadAllMedias(): void {
		this.readAllMedia().subscribe(data => {
			this.initMedias = data;
		});
	}

	/**
	 * @method testCrudMedia() - test du service
	 * @returns {Observable}
	 */
	testCrudMedia() {
	}
}
