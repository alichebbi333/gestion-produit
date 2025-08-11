import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SmartphoneService } from '../../core/services/smartphone.service';
import { Smartphone } from '../../core/models/smartphone.model';

@Component({
  selector: 'app-admin-smartphones',
  templateUrl: './admin-smartphones.component.html',
  styleUrls: ['./admin-smartphones.component.css']
})
export class AdminSmartphonesComponent {
  smartphones: Smartphone[] = [];
  selectedPhone: Smartphone | null = null;

  constructor(private smartphoneService: SmartphoneService, private router: Router) {
    this.smartphoneService.getSmartphones().subscribe(
      smartphone => { this.smartphones = smartphone; })
  }

  // Returns a valid image src for both base64 and normal URLs
  getImageSrc(imageUrl: string | undefined | null): string {
    if (!imageUrl) return '';
    if (imageUrl.startsWith('data:') || imageUrl.startsWith('http') || imageUrl.startsWith('assets/')) {
      return imageUrl;
    }
    return 'data:image/png;base64,' + imageUrl;
  }

  onEdit(phone: Smartphone): void {
    this.router.navigate(['/edit', phone.id]);
  }

  onDelete(id: string): void {
    this.smartphoneService.deleteSmartphone(id).subscribe(() => {
      this.smartphones = this.smartphones.filter(phone => phone.id !== id);
      this.selectedPhone = null;
    });
  }
}
