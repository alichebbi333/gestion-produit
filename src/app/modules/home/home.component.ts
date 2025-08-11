import { Component, OnInit } from '@angular/core';
import { SmartphoneService } from '../../core/services/smartphone.service';
import { Smartphone } from '../../core/models/smartphone.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  smartphones: Smartphone[] = [];
  selectedPhone: Smartphone | null = null;

  constructor(private smartphoneService: SmartphoneService) {}

  ngOnInit(): void {
    this.smartphoneService.getSmartphones().subscribe(
      smartphone =>{ this.smartphones = smartphone;})
  }
}
