import { MemoService } from './../../services/memo/memo.service';
import { Memo } from '../../models/memo.model';
import { PlayingCardComponent } from '../../components/playing-card/playing-card.component';
import { Component, inject, input, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { Category } from '../../utils/memo.utils';
import { CacheService } from '../../services/cache.service';

@Component({
  selector: 'app-monster',
  imports: [PlayingCardComponent, ReactiveFormsModule, MatButtonModule, FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './memoForm.component.html',
  styleUrl: './memoForm.component.scss'
})
export class MemoFormComponent implements OnInit, OnDestroy {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private memoService = inject(MemoService);
  private cacheService = inject(CacheService);
  private fb = inject(FormBuilder);

  private memoId: number = 0;
  routeSubscription: Subscription | null = null;
  private formValueSubscription: Subscription | null = null;
  monsterTypes = Object.values(Category);
  formGroup = this.fb.group({
    type: [Category.JAVA, Validators.required],
    niveau: [1, [Validators.required, Validators.min(0), Validators.max(20)]],
    question: ['', [Validators.required]],
    reponse: [''],
  })

  memo: Memo = Object.assign(new Memo(), this.formGroup.value);

  ngOnInit(): void {
    this.loadDefaultValue();
    this.formValueSubscription = this.formGroup.valueChanges.subscribe(data => {
      this.memo = Object.assign(new Memo(), data);
      this.memo.name = this.memo.type;
    }
    );

    this.routeSubscription = this.route.params.subscribe(params => {
      if (params['memoId']) {
        this.memoId = +params['memoId'];
        const memoFound = this.memoService.memos().find(m => +m.id === this.memoId);
        if (memoFound) {
          this.memo = memoFound;
          this.formGroup.patchValue(this.memo);
        }
      }
    });
  }

  private loadDefaultValue(): void {
    const cacheCategory = this.cacheService.getSelectionCategory();
    const validtypes = Object.values(Category);
    const isCategoryValid = validtypes.includes(cacheCategory as Category);
    if (cacheCategory && isCategoryValid) {
      this.formGroup.controls.type.setValue(cacheCategory as Category, { emitEvent: false });
    }
    const cacheLevel = this.cacheService.getSelectionLevel();
    if (cacheLevel) {
      this.formGroup.controls.niveau.setValue(parseInt(cacheLevel), { emitEvent: false });
    }
  }

  onSubmit(event: Event) {
    event.preventDefault();
    if(this.memoId === 0) {
      this.memoService.add(this.memo);
      this.cacheService.setSelectionCategory(this.memo.type);
      this.cacheService.setSelectionLevel(this.memo.niveau);

    } else {
      this.memo.id = this.memoId.toString();
      this.memoService.update(this.memo);
    }
    this.router.navigate(['/home']);
  }

  back() {
    this.router.navigate(['/home']);
  }

  delete() {
    this.router.navigate(['/home']);
  }

  isFieldValid(name: string) {
    const FormControl = this.formGroup.get(name);
    return FormControl?.invalid && (FormControl?.dirty || FormControl?.touched)
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
    this.formValueSubscription?.unsubscribe();
  }
}
