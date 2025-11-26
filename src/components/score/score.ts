import { Component, Input, SimpleChange, SimpleChanges } from '@angular/core';
import { boolPgiaModel } from '../../models/boolPgiaModel';

@Component({
  selector: 'app-score',
  imports: [],
  templateUrl: './score.html',
  styleUrl: './score.scss'
})
export class Score {
  @Input()
  colorsArr: string[] = []
  @Input()
  userSolustion_score: string[] = []
  solustion: string[] = []
  curLine: number = 0
  arr: string[][] = Array(6).fill(Array(4).fill("gray"))
  tries:number=6;
  ngOnInit() {
    while (this.solustion.length < 4) {
      let num = this.colorsArr[Math.floor(Math.random() * (this.colorsArr.length - 1))]
      let check = this.solustion.find(x => x == num)
      if (!check)
        this.solustion.push(num)
    }
    console.log(this.solustion);
    console.log(this.userSolustion_score);
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes["userSolustion_score"] && !changes["userSolustion_score"].firstChange)
      this.check()
  }
  check() {
    let index = 0
    for (let i = 0; i < this.userSolustion_score.length; i++) {
      if (this.solustion[i] == this.userSolustion_score[i]) {
        let x = [...this.arr[this.curLine]]
        x[index++] = ("black")
        if (index == 4)
        {
          alert("win!!!!!")
          return;
        }
        this.arr[this.curLine] = x
      }
    }
    for (let i = 0; i < this.userSolustion_score.length; i++) {
      let j = this.solustion.find(x => x == this.userSolustion_score[i])
      if (j && this.solustion[i] != this.userSolustion_score[i]) {
        let x = [...this.arr[this.curLine]]
        x[index++] = ("white")
        this.arr[this.curLine] = x
      }
    }
    if(this.curLine==this.tries-1)
        alert("game over:(")
    this.curLine++
  }
}
