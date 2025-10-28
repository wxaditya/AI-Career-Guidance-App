// src/utils/generateReport.ts
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface ReportData {
  userName: string;
  userEmail: string;
  skills: string[];
  recommendations: Array<{
    careerName: string;
    matchScore: number;
    matchingSkills: string[];
    missingSkills: string[];
  }>;
  skillGaps: string[];
  timestamp: string;
}

export function generateCareerReport(data: ReportData) {
  const doc = new jsPDF();
  
  // Header
  doc.setFillColor(79, 70, 229); // Indigo
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('AI Career Guidance Report', 105, 20, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated for: ${data.userName}`, 105, 30, { align: 'center' });
  
  // Reset text color
  doc.setTextColor(0, 0, 0);
  
  let yPosition = 50;
  
  // User Information
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Personal Information', 20, yPosition);
  yPosition += 10;
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Name: ${data.userName}`, 20, yPosition);
  yPosition += 7;
  doc.text(`Email: ${data.userEmail}`, 20, yPosition);
  yPosition += 7;
  doc.text(`Report Date: ${data.timestamp}`, 20, yPosition);
  yPosition += 15;
  
  // Current Skills
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Current Skills', 20, yPosition);
  yPosition += 10;
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  const skillsText = data.skills.join(', ');
  const splitSkills = doc.splitTextToSize(skillsText, 170);
  doc.text(splitSkills, 20, yPosition);
  yPosition += (splitSkills.length * 7) + 15;
  
  // Career Recommendations
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Top Career Recommendations', 20, yPosition);
  yPosition += 10;
  
  data.recommendations.forEach((rec, index) => {
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }
    
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text(`${index + 1}. ${rec.careerName}`, 20, yPosition);
    yPosition += 7;
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Match Score: ${rec.matchScore}%`, 25, yPosition);
    yPosition += 7;
    
    doc.text(`Matching Skills: ${rec.matchingSkills.join(', ')}`, 25, yPosition);
    yPosition += 7;
    
    if (rec.missingSkills.length > 0) {
      doc.setTextColor(249, 115, 22); // Orange
      doc.text(`Skills to Learn: ${rec.missingSkills.join(', ')}`, 25, yPosition);
      doc.setTextColor(0, 0, 0);
      yPosition += 7;
    }
    
    yPosition += 5;
  });
  
  // Skill Gap Summary
  if (data.skillGaps.length > 0) {
    if (yPosition > 240) {
      doc.addPage();
      yPosition = 20;
    }
    
    yPosition += 10;
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Skills to Develop', 20, yPosition);
    yPosition += 10;
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    
    autoTable(doc, {
      startY: yPosition,
      head: [['#', 'Skill Name', 'Priority']],
      body: data.skillGaps.map((skill, index) => [
        (index + 1).toString(),
        skill,
        index < 3 ? 'High' : 'Medium'
      ]),
      theme: 'striped',
      headStyles: { fillColor: [79, 70, 229] },
      margin: { left: 20, right: 20 }
    });
  }
  
  // Footer
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setTextColor(128, 128, 128);
    doc.text(
      `AI Career Guidance Platform - Page ${i} of ${pageCount}`,
      105,
      290,
      { align: 'center' }
    );
  }
  
  // Save the PDF
  doc.save(`Career_Report_${data.userName.replace(/\s+/g, '_')}_${Date.now()}.pdf`);
}