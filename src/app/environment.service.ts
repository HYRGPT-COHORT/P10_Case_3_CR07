import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EnvironmentService {
  production = false;
  apiBaseUrl = 'http://localhost:8085/api';
  constructor() { }
}
