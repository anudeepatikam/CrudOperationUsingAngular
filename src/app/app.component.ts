import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MobileService } from './mobile.service';
import { Product } from './models/product';
import { error } from 'console';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, NgFor,FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'MobileApp';
  mobiles: Product[] = [];
  filtered: Product[] = [];
   newmobiles: Product ={
  id: 0,
  title: '',
  price: 0,
  category: '',
  description: '',
  image: '',
  rating: {
    rate: 0,
    count: 0
  }
};
tempmob=this.newmobiles;

rate=0;
  ids:number[]=[]
  Form_Header='Add New Product ';
  ProductName='';
  hasopen=false;
  AddMobile(){
    this.hasopen=true;  
     this.newmobiles = {
    id: 0,
    title: '',
    price: 0,
    category: '',
    description: '',
    image: '',
    rating: {
      rate: 0,
      count: 0
    }
  };
  }
  constructor(private ms: MobileService) {}
  hasError=false;
  ngOnInit(): void {
    this.ms.fetchMobiles().subscribe((data: Product[]) => {
      console.log(data);
      this.mobiles = data;
      this.filtered = this.mobiles.filter(item => item.title.length < 40);  
       this.hasError=false;
       console.log(this.filtered);
    },
    (error)=>{
      console.log('error occured ')
      this.hasError=true;
    })
     console.log(this.hasError);
  }

  Remove(id: number){
    this.ms.RemoveMobile(id).subscribe({
      next:()=>{
        this.ms.fetchMobiles().subscribe((data:Product[])=>{
          this.mobiles=data; 
          this.ids.push(id);
          console.log(this.mobiles)
          this.filtered=this.mobiles.filter(item=>item.title.length<40);  
          for(let x of this.ids ){
            this.filtered=this.filtered.filter(item=>item.id!=x);
          }
          console.log(this.filtered)
        })
      },
      error:(err)=>{
        this.hasError=true;
      }
    })
  }
  closeform(){
    this.hasopen=false; 
     this.newmobiles = {
    id: 0,
    title: '',
    price: 0,
    category: '',
    description: '',
    image: '',
    rating: {
      rate: 0,
      count: 0
    }
  };
  }
  saveMobile(newmobiles: Product) { 
     console.log(newmobiles)
    if(newmobiles.id==0){
      
  this.ms.AddMobile(newmobiles).subscribe(
    response => {
      console.log('Product added');
      console.log(response);
      // Refresh only after add succeeds
      this.ms.fetchMobiles().subscribe((data: Product[]) => {
        this.mobiles = data;
        this.filtered = this.mobiles.filter(item => item.title.length < 40); 
        this.filtered.push(newmobiles);

        this.hasError = false;
      });
      this.closeform(); // Optionally close the form
    },
    error => {
      this.hasError = true;
    }
  );
    }
    else{
      this.ms.EditMobile(newmobiles.id,newmobiles).subscribe({
        next:(res:Product)=>{
          console.log('Edit was clicked '+ res)
           const i = this.mobiles.findIndex(m => m.id === res.id);
         if (i !== -1) {
               this.mobiles[i] = res;
          }

   
        this.filtered = this.mobiles.filter(item => item.title.length < 40);
        },
        
        error:(error)=>{
          console.log('Error  was occured  '+ error )
        }
      })
      console.log('Edit was clicked ') 
      this.hasopen=false;
    }
}


  EditMobile(id: Number,x:Product){
    this.hasopen=true;
    this.newmobiles=x;   
    this.Form_Header="Edit Form";

  }
}





