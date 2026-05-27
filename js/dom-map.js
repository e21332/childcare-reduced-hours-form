export const detailRowCount = 15;

export const approvalMappings = Array.from({ length: detailRowCount }, (_, index) => {
  const row = index + 1;
  const group = row * 2;
  const textboxNumber = row + 3;

  return {
    row,
    group,
    disagreeId: `optionbutton${group}-2`,
    agreeId: `optionbutton${group}-1`,
    dateId: `textbox${textboxNumber}-1`,
    noteId: `textbox9-${row}`,
  };
});

export const firstPhaseTimePairs = [
  ["textbox4-3-1", "textbox4-3-2"],
  ["textbox5-3-1", "textbox5-3-2"],
  ["textbox6-3-1", "textbox6-3-2"],
  ["textbox7-3-1", "textbox7-3-2"],
  ["textbox8-3-1", "textbox8-3-2"],
];
