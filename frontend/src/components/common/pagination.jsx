// /components/common/pagination.js
export const generatePaginationButtons = (currentPage, totalPages) => {
  const buttons = [];
  
  // Always show first page
  buttons.push(1);
  
  // If total pages is less than or equal to 7, show all pages
  if (totalPages <= 7) {
    for (let i = 2; i <= totalPages; i++) {
      buttons.push(i);
    }
    return buttons;
  }
  
  // Calculate start and end pages
  let startPage = Math.max(2, currentPage - 2);
  let endPage = Math.min(totalPages - 1, currentPage + 2);
  
  // Adjust if we're near the beginning
  if (currentPage <= 4) {
    startPage = 2;
    endPage = 5;
  }
  
  // Adjust if we're near the end
  if (currentPage >= totalPages - 3) {
    startPage = totalPages - 4;
    endPage = totalPages - 1;
  }
  
  // Add ellipsis after first page if needed
  if (startPage > 2) {
    buttons.push('...');
  }
  
  // Add middle pages
  for (let i = startPage; i <= endPage; i++) {
    buttons.push(i);
  }
  
  // Add ellipsis before last page if needed
  if (endPage < totalPages - 1) {
    buttons.push('...');
  }
  
  // Always show last page
  if (totalPages > 1) {
    buttons.push(totalPages);
  }
  
  return buttons;
};