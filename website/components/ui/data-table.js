import { useMemo, useState } from 'react'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Select } from './field'
import { Button } from './button'

/**
 * Sortable, searchable, paginated table (TanStack Table v8).
 * `search` is matched against every field listed in `searchKeys`.
 */
export function DataTable({
  columns,
  data,
  caption,
  search = '',
  searchKeys = [],
  initialSorting = [],
  onRowClick,
  empty,
  pageSizes = [10, 25, 50],
}) {
  const [sorting, setSorting] = useState(initialSorting)
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: pageSizes[0] })

  const globalFilterFn = useMemo(
    () => (row, _id, value) => {
      const needle = String(value).toLowerCase()
      return searchKeys.some((key) => String(row.original[key] ?? '').toLowerCase().includes(needle))
    },
    [searchKeys]
  )

  const table = useReactTable({
    data,
    columns,
    state: { sorting, pagination, globalFilter: search },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    globalFilterFn,
    autoResetPageIndex: true,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  const total = table.getFilteredRowModel().rows.length
  const { pageIndex, pageSize } = table.getState().pagination
  const from = total === 0 ? 0 : pageIndex * pageSize + 1
  const to = Math.min(total, (pageIndex + 1) * pageSize)
  const sortedRows = table.getSortedRowModel().rows

  return (
    <div>
      <div className="scroll-thin overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          {/* The Panel title bar above repeats this, so the caption is for screen
              readers only; it also says how many rows the table is showing. */}
          <caption className="sr-only">
            {caption}. {total} {total === 1 ? 'row' : 'rows'}
            {total > pageSize ? `, showing ${from} to ${to}` : ''}. Column headers are buttons that sort the table.
          </caption>
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id} className="bg-rail text-white">
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  const canSort = header.column.getCanSort()
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none'}
                      className={cn(
                        'px-4 py-2.5 text-left text-sm font-semibold',
                        header.column.columnDef.meta?.align === 'right' && 'text-right'
                      )}
                    >
                      {canSort ? (
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className="inline-flex items-center gap-1.5 hover:underline"
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {sorted === 'asc' ? (
                            <ArrowUp className="size-3" />
                          ) : sorted === 'desc' ? (
                            <ArrowDown className="size-3" />
                          ) : (
                            <ArrowUpDown className="size-3 opacity-50" />
                          )}
                        </button>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                onKeyDown={onRowClick ? (e) => e.key === 'Enter' && onRowClick(row.original) : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                className={cn(
                  'odd:bg-white even:bg-stripe transition-colors',
                  onRowClick && 'cursor-pointer hover:bg-hover focus-visible:bg-hover'
                )}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={cn('px-4 py-2.5 whitespace-nowrap', cell.column.columnDef.meta?.align === 'right' && 'text-right')}
                  >
                    {flexRender(cell.column.columnDef.cell, {
                      ...cell.getContext(),
                      position: sortedRows.indexOf(row) + 1,
                    })}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {total === 0 && empty}

      {total > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-xs text-ink-soft">
          <span className="tabular">
            Showing {from} to {to} of {total}
          </span>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              Rows
              <Select
                aria-label="Rows per page"
                value={pageSize}
                onChange={(e) => table.setPageSize(Number(e.target.value))}
                className="h-8 w-[4.5rem] text-xs"
              >
                {pageSizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </Select>
            </label>
            <div className="flex items-center gap-1">
              <Button variant="secondary" size="icon" className="size-8" aria-label="Previous page" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                <ChevronLeft />
              </Button>
              <span className="tabular min-w-16 text-center">
                {pageIndex + 1} / {Math.max(1, table.getPageCount())}
              </span>
              <Button variant="secondary" size="icon" className="size-8" aria-label="Next page" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                <ChevronRight />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
