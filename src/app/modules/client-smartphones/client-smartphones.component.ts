import { Component } from '@angular/core';
import { SmartphoneService } from '../../core/services/smartphone.service';
import { Smartphone } from '../../core/models/smartphone.model';

@Component({
  selector: 'app-client-smartphones',
  templateUrl: './client-smartphones.component.html',
  styleUrls: ['./client-smartphones.component.css']
})
export class ClientSmartphonesComponent {
  smartphones: Smartphone[] = [];
  selectedPhone: Smartphone | null = null;

  constructor(private smartphoneService: SmartphoneService) {
    this.smartphoneService.getSmartphones().subscribe(
      smartphone =>{ this.smartphones = smartphone;})
  }

  // Returns a valid image src for both base64 and normal URLs
  getImageSrc(imageUrl: string | undefined | null): string {
    if (!imageUrl) return '';
    if (imageUrl.startsWith('data:') || imageUrl.startsWith('http') || imageUrl.startsWith('assets/')) {
      return imageUrl;
    }
    return 'data:image/png;base64,' + imageUrl;
  }
}
