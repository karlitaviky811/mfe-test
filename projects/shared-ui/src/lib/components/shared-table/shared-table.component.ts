import { CommonModule } from '@angular/common';
import {
  AfterContentInit,
  ChangeDetectionStrategy,
  Component,
  ContentChildren,
  Input,
  OnChanges,
  QueryList,
  SimpleChanges,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

export interface SharedTableColumn<T extends Record<string, unknown> = Record<string, unknown>> {
  key:  string;
  header: string;
  align?: 'start' | 'center' | 'end';
  width?: string;
  cell?: (row: T, index: number) => unknown;
}

@Component({
  selector: 'shared-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatPaginatorModule],
  templateUrl: './shared-table.component.html',
  styleUrl: './shared-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SharedTableComponent<T extends Record<string, unknown> = Record<string, unknown>>
  implements OnChanges, AfterContentInit {
  @Input({ required: true }) columns: ReadonlyArray<SharedTableColumn<T>> = [];
  @Input({ required: true }) data: ReadonlyArray<T> = [];
  @Input() caption?: string;
  @Input() emptyState = 'Sin registros disponibles';
  @Input() showPaginator = true;
  @Input() pageSize = 10;
  @Input() pageSizeOptions: ReadonlyArray<number> = [5, 10, 20];
  @ContentChildren(TemplateRef) cellTemplatesQuery!: QueryList<TemplateRef<any>>;
  cellTemplates: { [key: string]: TemplateRef<any> } = {};

  readonly dataSource = new MatTableDataSource<T>();
  displayedColumns: string[] = [];

  @ViewChild(MatPaginator) set paginator(paginator: MatPaginator | undefined) {
    this.dataSource.paginator = paginator;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['columns']) {
      this.displayedColumns = this.columns.map(column => String(column.key));
    }

    if (changes['data']) {
      this.dataSource.data = this.data.slice();
    }
  }

  ngAfterContentInit() {
  this.cellTemplatesQuery.forEach((tpl: any) => {
    console.log(tpl);
    const attrs = tpl._declarationTContainer?.mergedAttrs;
    if (attrs) {
      const idx = attrs.indexOf('cellTemplate');
      if (idx !== -1 && attrs.length > idx + 1) {
        const key = attrs[idx + 1];
        this.cellTemplates[key] = tpl;
      }
    }
  });
}

  getCellValue(column: SharedTableColumn<T>, row: T, index: number): unknown {
    if (column.cell) {
      return column.cell(row, index);
    }

    const key = column.key as keyof T;
    const fallbackKey = column.key as keyof typeof row;
    return (row?.[key] ?? row?.[fallbackKey]) ?? '';
  }

  columnId(column: SharedTableColumn<T>): string {
    return String(column.key);
  }

  columnTrackBy = (_: number, column: SharedTableColumn<T>) => column.key;

  resolveTextAlign(column: SharedTableColumn<T>): 'start' | 'center' | 'end' {
    return column.align ?? 'start';
  }

  resolveWidth(column: SharedTableColumn<T>): string | null {
    return column.width ?? null;
  }

  shouldRenderPaginator(): boolean {
    return this.showPaginator && this.data.length > this.pageSize;
  }
}
