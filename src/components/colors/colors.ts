import { Component, output, Output, signal, WritableSignal } from '@angular/core';
import { GameBoard } from '../game-board/game-board';
import { Score } from '../score/score';

@Component({
  selector: 'app-colors',
  imports: [GameBoard, Score],
  templateUrl: './colors.html',
  styleUrl: './colors.scss'
})
export class Colors {
  colors: string[] = ["red", "orange", "yellow", "green", "blue", "lightblue"]
  colorsDisable: boolean[] = Array(7).fill(false)
  currentColor: string = ""
  usedColors: string[] = []
  wasUsed: boolean = false
  userSolution: string[] = []
  matToPoint: string[][] = []
  paint(color: string) {
    let i;
    for (i = 0; i < this.colors.length; i++) {
      if (this.currentColor == this.colors[i])
        break;
    }
    if (i < this.colors.length)
      this.colorsDisable[i] = false
    this.currentColor = color;
    for (i = 0; i < this.colors.length; i++) {
      if (this.currentColor == this.colors[i])
        break;
    }
    this.colorsDisable[i] = true
  }

  setSolution(arr: string[]) {
    this.userSolution = arr
  }
}



