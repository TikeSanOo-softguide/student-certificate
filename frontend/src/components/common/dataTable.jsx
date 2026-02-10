import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Checkbox } from '@/components/ui/checkbox';
import { Eye, Edit2, Trash2 } from 'lucide-react';

/**
 * Generic DataTable Component
 * @param {Array} columns - Array of column definitions { header: string, accessor: string, align: 'left'|'center'|'right', render?: fn }
 * @param {Array} data - Array of row objects
 * @param {Object} actions - Optional actions { view: fn, edit: fn, delete: fn }
 * @param {Boolean} selectable - Whether to show checkboxes for selection
 * @param {Function} onSelectionChange - Callback when selection changes
 */
export default function DataTable({
  columns,
  data,
  actions,
  selectable = false,
  onSelectionChange,
}) {
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);

  const handleRowSelect = (rowId) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(rowId)) {
      newSelected.delete(rowId);
    } else {
      newSelected.add(rowId);
    }
    setSelectedRows(newSelected);
    if (onSelectionChange) {
      onSelectionChange(Array.from(newSelected));
    }
  };

  const handleSelectAll = () => {
    if (selectAll) {
      // Deselect all
      setSelectedRows(new Set());
      if (onSelectionChange) onSelectionChange([]);
    } else {
      // Select all
      const allIds = data.map((row, index) => index);
      setSelectedRows(new Set(allIds));
      if (onSelectionChange) onSelectionChange(allIds);
    }
    setSelectAll(!selectAll);
  };

  const actionIcons = {
    view: {
      icon: <Eye className="h-4 w-4" />,
      color: 'text-blue-400',
      hover: 'hover:text-blue-300 hover:bg-blue-500/10',
    },
    edit: {
      icon: <Edit2 className="h-4 w-4" />,
      color: 'text-amber-400',
      hover: 'hover:text-amber-300 hover:bg-amber-500/10',
    },
    delete: {
      icon: <Trash2 className="h-4 w-4" />,
      color: 'text-rose-400',
      hover: 'hover:text-rose-300 hover:bg-rose-500/10',
    },
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-transparent">
            {selectable && (
              <TableHead className="w-12 text-center font-medium text-slate-400">
                <Checkbox
                  checked={selectAll}
                  onCheckedChange={handleSelectAll}
                  className="border-slate-500 data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500"
                />
              </TableHead>
            )}
            {columns.map((col, idx) => (
              <TableHead
                key={idx}
                className={`font-medium text-slate-400 ${col.align === 'center' ? 'text-center' : 'text-left'} ${col.pl ? `pl-${col.pl}` : ''}`}
              >
                {col.header}
              </TableHead>
            ))}
            {actions && (
              <TableHead className="text-center font-medium text-slate-400">Actions</TableHead>
            )}
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((row, idx) => (
            <TableRow key={idx} className="border-white/5 transition-colors hover:bg-white/5">
              {selectable && (
                <TableCell className="text-center">
                  <Checkbox
                    checked={selectedRows.has(idx)}
                    onCheckedChange={() => handleRowSelect(idx)}
                    className="border-slate-500 data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500"
                  />
                </TableCell>
              )}

              {columns.map((col, cidx) => (
                <TableCell
                  key={cidx}
                  className={`align-middle ${col.align === 'center' ? 'text-center' : 'text-left'} ${col.pl ? `pl-${col.pl}` : ''}`}
                >
                  {col.render ? col.render(row) : (row[col.accessor] ?? '-')}
                </TableCell>
              ))}

              {actions && (
                <TableCell className="text-center align-middle">
                  <TooltipProvider>
                    <div className="flex items-center justify-center gap-1">
                      {actions.view && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => actions.view(row)}
                              className={`h-8 w-8 ${actionIcons.view.color} ${actionIcons.view.hover}`}
                            >
                              {actionIcons.view.icon}
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent className="border-white/10 bg-slate-800 text-white">
                            <p>View</p>
                          </TooltipContent>
                        </Tooltip>
                      )}
                      {actions.edit && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => actions.edit(row)}
                              className={`h-8 w-8 ${actionIcons.edit.color} ${actionIcons.edit.hover}`}
                            >
                              {actionIcons.edit.icon}
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent className="border-white/10 bg-slate-800 text-white">
                            <p>Edit</p>
                          </TooltipContent>
                        </Tooltip>
                      )}
                      {actions.delete && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => actions.delete(row)}
                              className={`h-8 w-8 ${actionIcons.delete.color} ${actionIcons.delete.hover}`}
                            >
                              {actionIcons.delete.icon}
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent className="border-white/10 bg-slate-800 text-white">
                            <p>Delete</p>
                          </TooltipContent>
                        </Tooltip>
                      )}
                    </div>
                  </TooltipProvider>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
