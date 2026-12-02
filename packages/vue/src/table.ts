export interface NwColumn<Row> {
  readonly key: string
  readonly label: string
  readonly cell: (row: Row) => string | number
  readonly sortable?: boolean
  readonly compare?: (left: Row, right: Row) => number
}

export interface NwSort {
  readonly key: string
  readonly direction: 'ascending' | 'descending'
}
