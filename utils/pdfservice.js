const jsPDF = require('jspdf');

const generateServiceReport = (user, entries, period) => {
  const doc = new jsPDF();
  
  // Title
  doc.setFontSize(20);
  doc.setTextColor(40, 40, 40);
  doc.text('Ministry Service Report', 105, 20, { align: 'center' });
  
  // User info
  doc.setFontSize(12);
  doc.text(`Name: ${user.name}`, 20, 40);
  doc.text(`Period: ${period}`, 20, 50);
  doc.text(`Report Date: ${new Date().toLocaleDateString()}`, 20, 60);
  
  // Summary
  doc.setFontSize(16);
  doc.text('Summary', 20, 80);
  
  const totalHours = entries.reduce((sum, entry) => sum + entry.hours, 0);
  const totalPlacements = entries.reduce((sum, entry) => sum + entry.placements, 0);
  
  doc.setFontSize(12);
  doc.text(`Total Hours: ${totalHours.toFixed(1)}`, 20, 95);
  doc.text(`Total Placements: ${totalPlacements}`, 20, 105);
  
  // Entries table
  let yPosition = 130;
  doc.setFontSize(14);
  doc.text('Service Time Entries', 20, yPosition);
  yPosition += 10;
  
  // Table headers
  doc.setFillColor(59, 130, 246);
  doc.setTextColor(255, 255, 255);
  doc.rect(20, yPosition, 170, 10, 'F');
  doc.text('Date', 25, yPosition + 7);
  doc.text('Hours', 80, yPosition + 7);
  doc.text('Placements', 120, yPosition + 7);
  doc.text('Notes', 150, yPosition + 7);
  
  yPosition += 10;
  doc.setTextColor(0, 0, 0);
  
  // Table rows
  entries.forEach((entry, index) => {
    if (yPosition > 270) {
      doc.addPage();
      yPosition = 20;
    }
    
    doc.text(entry.date, 25, yPosition + 7);
    doc.text(entry.hours.toString(), 80, yPosition + 7);
    doc.text(entry.placements.toString(), 120, yPosition + 7);
    
    // Truncate long notes
    const shortNotes = entry.notes.length > 20 ? entry.notes.substring(0, 20) + '...' : entry.notes;
    doc.text(shortNotes, 150, yPosition + 7);
    
    yPosition += 10;
  });
  
  return doc.output('blob');
};

module.exports = { generateServiceReport };