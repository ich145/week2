import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Food } from '../food';

@Component({
  selector: 'app-pastadetail',
  templateUrl: './pastadetail.page.html',
  styleUrls: ['./pastadetail.page.scss'],
  standalone: false,
})
export class PastadetailPage implements OnInit {
  index = 0;
  pasta: any = {};
  newStep: number | null = null;
  newInstruction = '';

  constructor(
    private route: ActivatedRoute,
    private foodservice: Food,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.index = Number(params['index']);
      this.loadPasta();
    });
  }

  private loadPasta() {
    this.foodservice.pastaDetail(this.index).subscribe((data) => {
      this.pasta = data;
      this.cdr.markForCheck();
    });
  }

  addInstruction() {
    if (!this.newStep || !this.newInstruction.trim()) {
      alert('Isi nomor langkah dan instruksi terlebih dahulu.');
      return;
    }

    this.foodservice
      .addInstruction(this.pasta.id, this.newStep, this.newInstruction.trim())
      .subscribe({
        next: (response: any) => {
          if (response.result === 'success') {
            this.newStep = null;
            this.newInstruction = '';
            this.loadPasta();
          } else {
            alert(response.message || 'Instruksi gagal ditambahkan.');
          }
        },
        error: (error) => {
          console.error('Gagal menambahkan instruksi:', error);
          alert('Permintaan gagal. Periksa endpoint layanan instruksi.');
        },
      });
  }

  deletepasta(id: any) {
    this.foodservice.deletePasta(id).subscribe((response: any) => {
      if (response.result === 'success') {
        alert('success');
        this.router.navigate(['/pasta']);
      } else {
        alert(response.message);
      }
    });
  }
}
