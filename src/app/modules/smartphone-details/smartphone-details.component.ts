import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Smartphone } from '../../core/models/smartphone.model';

@Component({
  selector: 'app-smartphone-details',
  templateUrl: './smartphone-details.component.html',
  styleUrls: ['./smartphone-details.component.css']
})
export class SmartphoneDetailsComponent implements OnInit {
  smartphone: Smartphone | undefined;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const id = (this.route.snapshot.paramMap.get('id'));
    const smartphones = JSON.parse(localStorage.getItem('smartphones') || '[]');
    this.smartphone = smartphones.find((s: Smartphone) => s.id === id);
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
