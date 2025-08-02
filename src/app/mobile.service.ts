import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from './models/product';
import { urlencoded } from 'express';
import { stringify } from 'querystring';

@Injectable({
  providedIn: 'root'
})
export class MobileService {
 
  constructor(private http :HttpClient) { } 
  i=15;
  url="https://fakestoreapi.com/products";
  fetchMobiles(): Observable<Product[]>{
    return this.http.get<Product[]>(this.url);
  }

  RemoveMobile(id:number):Observable<Product>{
    const url=`https://fakestoreapi.com/products/${id}`; 
    console.log(url);
    return this.http.delete<Product>(url);

  }
 
  AddMobile(mob:Product){
    const payload ={
     "id": this.i++,
  "title": mob.title,
  "price": mob.price,
  "description": mob.category,
  "category": mob.category,
  "image": "http://example.com"
    }  
   return this.http.post(this.url,payload);

  }

  GetMobileId(id:number):Observable<Product>{
  const url=`https://fakestoreapi.com/products/${id}`; 
    console.log(url);
    return this.http.get<Product>(url);
  }
  EditMobile(id:number,temp:Product){
      const url=`https://fakestoreapi.com/products/${id}`;  

      return this.http.put<Product>(url,temp);
  }
}
