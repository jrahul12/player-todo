import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Icricket } from '../component/type/type';
import { cricketers } from '../component/model/data';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-cricket',
  templateUrl: './cricket.component.html',
  styleUrls: ['./cricket.component.scss']
})
export class CricketComponent {

  constructor(private snackBar: MatSnackBar) { }

  isInEditMode: boolean = false;
  editId!: string;
  cricketArr: Icricket[] = cricketers
  @ViewChild('nameCtrl') nameCtrl!: ElementRef<HTMLInputElement>
  @ViewChild('centuriesCtrl') centuriesCtrl!: ElementRef<HTMLInputElement>
  @ViewChild('roleCtrl') roleCtrl!: ElementRef<HTMLInputElement>
  @ViewChild('imageCtrl') imageCtrl!: ElementRef<HTMLInputElement>

  onAdd(): void {
    let nam = this.nameCtrl.nativeElement.value.trim();
    let cen = this.centuriesCtrl.nativeElement.value.trim();
    let ro = this.roleCtrl.nativeElement.value.trim();
    let img = this.imageCtrl.nativeElement.value.trim();
    if (!nam || !cen || !ro || !img) return;
    let createObj: Icricket = {
      name: nam,
      centuries: cen,
      role: ro,
      img: img,
      id: Date.now().toString()
    }
    this.cricketArr.unshift(createObj);
    this.nameCtrl.nativeElement.value = "";
    this.centuriesCtrl.nativeElement.value = "";
    this.roleCtrl.nativeElement.value = "";
    this.imageCtrl.nativeElement.value = "";
    this.snackBar.open(`PLAYER ADDED SUCCESSFULLY`,'close',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:3000
    })
  }
  onRemove(id: string): void {
    let value = this.cricketArr.findIndex(t => t.id === id);
    if (value > -1) {
      this.cricketArr.splice(value, 1);
    }
    this.snackBar.open(`PLAYER REMOVED SUCCESSFULLY`,'close',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:3000
    })
  }
  onEdit(cri: Icricket): void {
    this.nameCtrl.nativeElement.value = cri.name;
    this.centuriesCtrl.nativeElement.value = cri.centuries;
    this.roleCtrl.nativeElement.value = cri.role;
    this.imageCtrl.nativeElement.value = cri.img;
    this.isInEditMode = true;
    this.editId = cri.id;
  }
  onUpdate(): void {
    let update_obj: Icricket = {
      name: this.nameCtrl.nativeElement.value,
      role: this.roleCtrl.nativeElement.value,
      centuries: this.centuriesCtrl.nativeElement.value,
      img: this.imageCtrl.nativeElement.value,
      id: this.editId
    }
    let index = this.cricketArr.findIndex(c => c.id === update_obj.id);
    if (index > -1) {
      this.cricketArr[index] = update_obj;
      this.isInEditMode = false;
    }
    this.nameCtrl.nativeElement.value = "";
    this.roleCtrl.nativeElement.value = "";
    this.centuriesCtrl.nativeElement.value = "";
    this.imageCtrl.nativeElement.value = "";
    this.snackBar.open(`PLAYER UPDATED SUCCESSFULLY`,'close',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:3000
    })
  }
}
