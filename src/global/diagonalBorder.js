import method from './method';

// Send snapshots to keep callbacks from changing sheet data or border history.
export function notifyDiagonalBorderChanged(borderInfo, sheet, data, focus) {
    if (!borderInfo || (borderInfo.borderType !== 'border-diagonal-left' &&
        borderInfo.borderType !== 'border-diagonal-right')) return;

    const range = borderInfo.range || [];
    const selected = focus || range[range.length - 1];
    if (!selected) return;
    const row = selected.row_focus == null ? selected.row[0] : selected.row_focus;
    const column = selected.column_focus == null ? selected.column[0] : selected.column_focus;
    const cell = data[row] && data[row][column];
    const paramInfo = {
        sheetIndex: sheet.index,
        sheetName: sheet.name,
        sheetOrder: sheet.order,
        r: row,
        c: column,
        cell: cell == null ? null : cell,
        borderType: borderInfo.borderType,
        color: borderInfo.color,
        style: borderInfo.style,
        range,
    };
    method.createHookFunction('diagonalBorderChanged', $.extend(true, {}, paramInfo));
}
