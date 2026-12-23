import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class UserService {
	private _url = "http://jsonplaceholder.typicode.com/users";

	constructor(private _http: HttpClient){
	}

	getUsers(){
		return this._http.get<any[]>(this._url);
	}

    getUser(userId){
		return this._http.get<any>(this.getUserUrl(userId));
	}

    addUser(user){
		return this._http.post<any>(this._url, user);
	}

    updateUser(user){
		return this._http.put<any>(this.getUserUrl(user.id), user);
	}

    deleteUser(userId){
		return this._http.delete<any>(this.getUserUrl(userId));
	}

    private getUserUrl(userId){
		return this._url + "/" + userId;
	}
}
