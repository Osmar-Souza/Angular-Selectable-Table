import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-new-table',
  standalone: true,
  imports: [],
  templateUrl: './new-table.component.html',
  styleUrl: './new-table.component.scss',
})
export class NewTableComponent {
  data: string[][] = [
    ['A1', 'B1', 'C1', 'D1'],
    ['A2', 'B2', 'C2', 'D2'],
    ['A3', 'B3', 'C3', 'D3'],
    ['A4', 'B4', 'C4', 'D4'],
  ];

  isSelecting = false;

  // limite atual de seleção
  selectionStart: { row: number; col: number } | null = null;
  selectionEnd: { row: number; col: number } | null = null;

  // Mouse down: inicia seleção
  onMouseDown(row: number, col: number, event: MouseEvent): void {
    event.preventDefault();
    this.isSelecting = true;
    this.selectionStart = { row, col };
    this.selectionEnd = { row, col };
  }

  // Mouse over com botão pressionado: expande seleção
  onMouseOver(row: number, col: number, event: MouseEvent): void {
    if (!this.isSelecting || !this.selectionStart) return;
    event.preventDefault();
    this.selectionEnd = { row, col };
  }

  // Mouse up: finaliza seleção
  onMouseUp(): void {
    this.isSelecting = false;
  }

  // Verifica se a célula está dentro do retângulo selecionado
  isCellSelected(row: number, col: number): boolean {
    if (!this.selectionStart || !this.selectionEnd) return false;

    const rowMin = Math.min(this.selectionStart.row, this.selectionEnd.row);
    const rowMax = Math.max(this.selectionStart.row, this.selectionEnd.row);
    const colMin = Math.min(this.selectionStart.col, this.selectionEnd.col);
    const colMax = Math.max(this.selectionStart.col, this.selectionEnd.col);

    return row >= rowMin && row <= rowMax && col >= colMin && col <= colMax;
  }

  // Atualiza o valor da célula ao editar (contenteditable)
  onCellInput(event: Event, row: number, col: number): void {
    const value = (event.target as HTMLInputElement).value;
    this.data[row][col] = value;
  }

  // Copiar seleção para área de transferência (formato tipo CSV)
  async copySelection(): Promise<void> {
    if (!this.selectionStart || !this.selectionEnd) return;

    const rowMin = Math.min(this.selectionStart.row, this.selectionEnd.row);
    const rowMax = Math.max(this.selectionStart.row, this.selectionEnd.row);
    const colMin = Math.min(this.selectionStart.col, this.selectionEnd.col);
    const colMax = Math.max(this.selectionStart.col, this.selectionEnd.col);

    const rows: string[] = [];

    for (let r = rowMin; r <= rowMax; r++) {
      const cols: string[] = [];
      for (let c = colMin; c <= colMax; c++) {
        cols.push(this.data[r][c] ?? '');
      }
      rows.push(cols.join('\t')); // \t ajuda no colar em Excel/Sheets
    }

    const textToCopy = rows.join('\n');

    try {
      await navigator.clipboard.writeText(textToCopy);
      console.log('Copiado para a área de transferência:\n', textToCopy);
    } catch (err) {
      console.error('Erro ao copiar:', err);
    }
  }

  // Apagar (limpar) as células selecionadas
  clearSelection(): void {
    if (!this.selectionStart || !this.selectionEnd) return;

    const rowMin = Math.min(this.selectionStart.row, this.selectionEnd.row);
    const rowMax = Math.max(this.selectionStart.row, this.selectionEnd.row);
    const colMin = Math.min(this.selectionStart.col, this.selectionEnd.col);
    const colMax = Math.max(this.selectionStart.col, this.selectionEnd.col);

    for (let r = rowMin; r <= rowMax; r++) {
      for (let c = colMin; c <= colMax; c++) {
        this.data[r][c] = '';
      }
    }
  }

  // Atalhos de teclado: Ctrl+C e Delete
  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    // Ctrl+C
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'c') {
      event.preventDefault();
      this.copySelection();
    }

    // Delete ou Backspace
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      this.clearSelection();
    }
  }
}
