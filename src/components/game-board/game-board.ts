import { Component, Input, output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-game-board',
  imports: [],
  templateUrl: './game-board.html',
  styleUrl: './game-board.scss'
})
export class GameBoard {
  @Input()
  currentColor: string = ""
  circlrToPaint: number[] = []
  userSolution = output<string[]>();
  tries: number = 6;
  anser: object = {}
  mat: string[][] = Array(this.tries).fill(Array(4).fill("rgb(231, 231, 231)"))
  matBorder: string[][] = Array(this.tries).fill(Array(4))
  matDisable: boolean[][] = Array(this.tries).fill(Array(4).fill(true))
  usedColors: string[] = []
  curLine: number = 0
  wasUsed: boolean = false
  count: number = 0
  ngOnInit() {
    this.changeLine(false)
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes["currentColor"]) {
      let i = this.circlrToPaint[0]
      let j = this.circlrToPaint[1]
      let arr = [...this.mat[i]]
      arr[j] = this.currentColor
      this.mat[i] = arr
    }
  }

  chooseCircle(i: number, j: number) {
    this.matBorder.fill([""])
    let arr = [...this.mat[i]]
    arr[j] = "solid 5px white"
    this.matBorder[i] = arr
    this.circlrToPaint = [i, j]
  }
  changeLine(b: boolean) {
    let arr = [...this.matDisable[this.curLine]]
    arr.fill(b)
    this.matDisable[this.curLine] = arr
  }
  checkSolution() {
    let x = this.mat[this.curLine].find(x => x == "rgb(231, 231, 231)")
    console.log(x);
    if (!x) {
      this.userSolution.emit(this.mat[this.curLine])
      console.log(this.mat[this.curLine]);
      this.changeLine(true)
      this.curLine++
      this.changeLine(false)
    }
  }
}
