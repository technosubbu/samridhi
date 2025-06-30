package com.samridhi.controller.export.staffs.details;

import java.io.ByteArrayOutputStream;
import java.io.IOException;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Iterator;
import java.util.List;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.poi.hssf.usermodel.HSSFCellStyle;
import org.apache.poi.hssf.util.HSSFColor;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.CreationHelper;
import org.apache.poi.ss.usermodel.FormulaEvaluator;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFFont;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import com.samridhi.bean.staffs.StaffBean;
import com.samridhi.service.staffs.StaffsDetailsService;



@WebServlet("/StaffsPersonalDetails")
public class StaffsPersonalDetails extends HttpServlet {
	
	private static final long serialVersionUID = 1L;
	//private static String getbankaccname="";
	
	private static String staffstatus="active";
	
	
	public StaffsPersonalDetails() {
        super();
        
    }
protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		String filename = "";
		Calendar calendar = Calendar.getInstance();
        System.out.println("Original Calendar instance: " + calendar);

        // 2. Convert Calendar to Date object
        Date date = calendar.getTime();
		SimpleDateFormat sdf1 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        //String current_dateand_time = sdf1.format(date);
		
		ServletContext context = getServletContext();
		//String fromdate=request.getParameter("fromdate");
		//String todate=request.getParameter("todate");
		//String actyid=request.getParameter("actyid");
		//String bankaccountname=request.getParameter("bankaccountname");
		
		/*String month ="";
		int year=0;
		
		DateFormat df = new SimpleDateFormat("yyyy-MM-dd",Locale.ENGLISH);
		java.util.Date journeyDate;
		try {
			journeyDate = df.parse(getdatevalue);
			java.sql.Date sqlDate1 = new java.sql.Date(journeyDate.getTime());
			System.out.println(sqlDate1+" date is ");
			
			Calendar cal = Calendar.getInstance();
			cal.setTime(sqlDate1);
			month = cal.getDisplayName(Calendar.MONTH,Calendar.LONG, Locale.ENGLISH);
			//System.out.println("month of the date "+month);
			int day = cal.get(Calendar.DAY_OF_MONTH);
			year = cal.get(Calendar.YEAR);
			+
		} catch (ParseException e1) {
			// TODO Auto-generated catch block
			e1.printStackTrace();
		} */
		filename="Staffs_Personal_Details"+System.currentTimeMillis()+".xlsx";
		
		
		//String monthyear=month+" and "+year;
		String mimeType = context.getMimeType(filename);
		if (mimeType == null) {
			mimeType = "application/octet-stream";
		}
		
		response.setContentType(mimeType);
		response.setHeader("Content-Disposition", "attachment;filename="
				+ filename);
		
		@SuppressWarnings("resource")
		XSSFWorkbook workbook = new XSSFWorkbook();
		FormulaEvaluator fev = workbook.getCreationHelper().createFormulaEvaluator();
		
		XSSFSheet spreadsheet = workbook.createSheet("Teaching Staffs List");
		spreadsheet.setDefaultRowHeight((short)300);
		spreadsheet.setDefaultColumnWidth(10);
		spreadsheet.setColumnWidth(1, 1900);
		spreadsheet.setColumnWidth(2, 4500);
		spreadsheet.setColumnWidth(3, 4500);
		spreadsheet.setColumnWidth(4, 4500);
		spreadsheet.setColumnWidth(5, 4500);
		spreadsheet.setColumnWidth(6, 4500);
		spreadsheet.setColumnWidth(7, 4500);
		spreadsheet.setColumnWidth(8, 4500);
		spreadsheet.setColumnWidth(9, 4500);
		spreadsheet.setColumnWidth(10, 4500);
		spreadsheet.setColumnWidth(11, 4500);
		spreadsheet.setColumnWidth(12, 4500);
		spreadsheet.setColumnWidth(13, 4500);
		spreadsheet.setColumnWidth(14, 4500);
		spreadsheet.setColumnWidth(15, 4500);
		spreadsheet.setColumnWidth(16, 4500);
		spreadsheet.setColumnWidth(17, 4500);
		spreadsheet.setColumnWidth(18, 4500);
		spreadsheet.setColumnWidth(19, 4500);
		spreadsheet.setColumnWidth(20, 4500);
		spreadsheet.setColumnWidth(21, 4500);
		spreadsheet.setColumnWidth(22, 4500);
		spreadsheet.setColumnWidth(23, 4500);
		
		//sheet 1 ends
		
		//sheet 2
		XSSFSheet spreadsheet2 = workbook.createSheet("Non Teaching Staffs List");
		spreadsheet2.setDefaultRowHeight((short)300);
		spreadsheet2.setDefaultColumnWidth(10);
		
		//spreadsheet.createFreezePane( 4, 8 ); // freeze pane
		
		spreadsheet2.setColumnWidth(1, 1900);
		spreadsheet2.setColumnWidth(1, 1900);
		spreadsheet2.setColumnWidth(2, 4500);
		spreadsheet2.setColumnWidth(3, 4500);
		spreadsheet2.setColumnWidth(4, 4500);
		spreadsheet2.setColumnWidth(5, 4500);
		spreadsheet2.setColumnWidth(6, 4500);
		spreadsheet2.setColumnWidth(7, 4500);
		spreadsheet2.setColumnWidth(8, 4500);
		spreadsheet2.setColumnWidth(9, 4500);
		spreadsheet2.setColumnWidth(10, 4500);
		spreadsheet2.setColumnWidth(11, 4500);
		spreadsheet2.setColumnWidth(12, 4500);
		spreadsheet2.setColumnWidth(13, 4500);
		spreadsheet2.setColumnWidth(14, 4500);
		spreadsheet2.setColumnWidth(15, 4500);
		spreadsheet2.setColumnWidth(16, 4500);
		spreadsheet2.setColumnWidth(17, 4500);
		spreadsheet2.setColumnWidth(18, 4500);
		spreadsheet2.setColumnWidth(19, 4500);
		spreadsheet2.setColumnWidth(20, 4500);
		spreadsheet2.setColumnWidth(21, 4500);
		spreadsheet2.setColumnWidth(22, 4500);
		spreadsheet2.setColumnWidth(23, 4500);
		
		
		/*//sheet 3
		XSSFSheet spreadsheet23 = workbook.createSheet("Purchase Party Make Payments (Debit)");
		spreadsheet3.setDefaultRowHeight((short)300);
		spreadsheet3.setDefaultColumnWidth(10);
		
		//spreadsheet.createFreezePane( 4, 8 ); // freeze pane
		
		spreadsheet3.setColumnWidth(1, 1900);
		spreadsheet3.setColumnWidth(2, 12400);
		spreadsheet3.setColumnWidth(3, 6500);
		spreadsheet3.setColumnWidth(4, 4500);
		spreadsheet3.setColumnWidth(5, 4500);
		
		//sheet 3 ends
		
		//sheet 4
				XSSFSheet spreadsheet4 = workbook.createSheet("Service Party Make Payments (Debit)");
				spreadsheet4.setDefaultRowHeight((short)300);
				spreadsheet4.setDefaultColumnWidth(10);
				
				//spreadsheet.createFreezePane( 4, 8 ); // freeze pane
				
				spreadsheet4.setColumnWidth(1, 1900);
				spreadsheet4.setColumnWidth(2, 12400);
				spreadsheet4.setColumnWidth(3, 6500);
				spreadsheet4.setColumnWidth(4, 4500);
				spreadsheet4.setColumnWidth(5, 4500);
				
		//sheet 4 ends
				
				//sheet 5
				XSSFSheet spreadsheet5 = workbook.createSheet("Sales Party Received Payments (Credit)");
				spreadsheet5.setDefaultRowHeight((short)300);
				spreadsheet5.setDefaultColumnWidth(10);
				
				//spreadsheet.createFreezePane( 4, 8 ); // freeze pane
				
				spreadsheet5.setColumnWidth(1, 1900);
				spreadsheet5.setColumnWidth(2, 12400);
				spreadsheet5.setColumnWidth(3, 6500);
				spreadsheet5.setColumnWidth(4, 4500);
				spreadsheet5.setColumnWidth(5, 4500);
				
		//sheet 5 ends
		
				//sheet 6
				XSSFSheet spreadsheet6 = workbook.createSheet("Transfer Amount (self)");
				spreadsheet6.setDefaultRowHeight((short)300);
				spreadsheet6.setDefaultColumnWidth(10);
				
				//spreadsheet.createFreezePane( 4, 8 ); // freeze pane
				
				spreadsheet6.setColumnWidth(1, 1900);
				spreadsheet6.setColumnWidth(2, 7500);
				spreadsheet6.setColumnWidth(3, 6500);
				spreadsheet6.setColumnWidth(4, 4500);
				spreadsheet6.setColumnWidth(5, 12500);
				
		//sheet 6 ends
*/				
		//sheet 1 begins		
		XSSFRow row1=spreadsheet.createRow(2);
		XSSFRow row = spreadsheet.createRow(7);
		XSSFRow head=spreadsheet.createRow(0);
		
		XSSFRow row3 = spreadsheet.createRow(3);
		XSSFRow row4 = spreadsheet.createRow(4);
		XSSFRow row5 = spreadsheet.createRow(5);
		XSSFRow row8 = spreadsheet.createRow(8);
		XSSFRow row9 = spreadsheet.createRow(10);
		XSSFRow row10 = spreadsheet.createRow(11);
		
		//sheet 1 ends
		
		//sheet 2
			
		XSSFRow sh2head=spreadsheet2.createRow(0);
		
		XSSFRow sh2row2=spreadsheet2.createRow(2);
		XSSFRow sh2row3=spreadsheet2.createRow(3);
		XSSFRow sh2row4 = spreadsheet2.createRow(4);
		XSSFRow sh2row5 = spreadsheet2.createRow(5);
		XSSFRow sh2row7 = spreadsheet2.createRow(7);
		//sheet 2 ends
		
		/*//sheet 3
		
				XSSFRow sh3head=spreadsheet3.createRow(0);
				
				XSSFRow sh3row2=spreadsheet3.createRow(2);
				XSSFRow sh3row3=spreadsheet3.createRow(3);
				XSSFRow sh3row4 = spreadsheet3.createRow(4);
				XSSFRow sh3row5 = spreadsheet3.createRow(5);
				XSSFRow sh3row7 = spreadsheet3.createRow(7);
				//sheet 3 ends
				
				
				//sheet 4
				
				XSSFRow sh4head=spreadsheet4.createRow(0);
				
				XSSFRow sh4row2=spreadsheet4.createRow(2);
				XSSFRow sh4row3=spreadsheet4.createRow(3);
				XSSFRow sh4row4 = spreadsheet4.createRow(4);
				XSSFRow sh4row5 = spreadsheet4.createRow(5);
				XSSFRow sh4row7 = spreadsheet4.createRow(7);
				//sheet 4 ends
				
				//sheet 5
				
				XSSFRow sh5head=spreadsheet5.createRow(0);
				XSSFRow sh5row2=spreadsheet5.createRow(2);
				XSSFRow sh5row3=spreadsheet5.createRow(3);
				XSSFRow sh5row4 = spreadsheet5.createRow(4);
				XSSFRow sh5row5 = spreadsheet5.createRow(5);
				XSSFRow sh5row7 = spreadsheet5.createRow(7);
				//sheet 5 ends
		
				//sheet 6
				
				XSSFRow sh6head=spreadsheet6.createRow(0);
				XSSFRow sh6row2=spreadsheet6.createRow(2);
				XSSFRow sh6row3=spreadsheet6.createRow(3);
				XSSFRow sh6row4 = spreadsheet6.createRow(4);
				XSSFRow sh6row5 = spreadsheet6.createRow(5);
				XSSFRow sh6row6 = spreadsheet6.createRow(6);
				XSSFRow sh6row7 = spreadsheet6.createRow(7);
				//sheet 6 ends
*/				
		XSSFFont fonthead= workbook.createFont();
        fonthead.setFontHeightInPoints((short)18);
        fonthead.setFontName("Arial");
        fonthead.setColor(IndexedColors.WHITE.getIndex());
        fonthead.setBold(true);
		
		CellStyle style=workbook.createCellStyle();
		CellStyle sfr=workbook.createCellStyle();
		CellStyle stylehead=null;
		CellStyle stpurpose=workbook.createCellStyle();
		
		stpurpose.setBorderRight(HSSFCellStyle.BORDER_THICK);
		stpurpose.setBorderBottom(HSSFCellStyle.BORDER_THIN);
		stpurpose.setBorderLeft(HSSFCellStyle.BORDER_THICK);
		stpurpose.setAlignment(HSSFCellStyle.ALIGN_CENTER);
		
		XSSFFont fonpur= workbook.createFont();
		fonpur.setFontHeightInPoints((short)13);
		fonpur.setFontName("Arial");
		fonpur.setColor(IndexedColors.BLACK.getIndex());
		fonpur.setBold(true);
		stpurpose.setFont(fonpur);
        
		CellStyle cellStyle = workbook.createCellStyle();
	    CreationHelper createHelper = workbook.getCreationHelper();
	    short dateFormat = createHelper.createDataFormat().getFormat("dd-MM-yyyy h:mm:ss AM/PM");
	    
	    cellStyle.setDataFormat(dateFormat);
	    
		XSSFFont font=workbook.createFont();
		
		font.setBold(true);
		font.setColor(IndexedColors.BLACK.getIndex());
		style.setFont(font);
		
		style.setFillForegroundColor(HSSFColor.GREY_25_PERCENT.index);
		style.setFillPattern(HSSFCellStyle.SOLID_FOREGROUND);
		style.setBorderBottom(HSSFCellStyle.BORDER_THICK);
		style.setBorderTop(HSSFCellStyle.BORDER_THICK);
		style.setBorderRight(HSSFCellStyle.BORDER_DOUBLE);
		style.setBorderLeft(HSSFCellStyle.BORDER_DOUBLE);
		style.setAlignment(HSSFCellStyle.ALIGN_CENTER);
		
		sfr.setBorderRight(HSSFCellStyle.BORDER_THICK);
		sfr.setBorderBottom(HSSFCellStyle.BORDER_THIN);
		sfr.setBorderLeft(HSSFCellStyle.BORDER_THICK);
		
		XSSFCell cell;
		int i = 4;
		int sl_no = 1;
		int psl_no=1;
		int a=8;
		int spsl_no=1;
		int sa=8;
		
		int sspsl_no=1;
		int ssa=8;
		
		int ssspsl_no=1;
		int sssa=8;
		
		cell=head.createCell(1);
	
		head.setHeightInPoints(22);
		cell.setCellValue("ANT MATRICULATION SCHOOL");
		spreadsheet.addMergedRegion(new CellRangeAddress(0, 0, 1, 5));
		stylehead=workbook.createCellStyle();
        stylehead.setFillPattern(CellStyle.SOLID_FOREGROUND);
        stylehead.setAlignment(CellStyle.ALIGN_CENTER);
        stylehead.setFont(fonthead);
        
        // Setting cell style
        cell.setCellStyle(stylehead);
        
		//sheet2 starts
		
		cell=sh2head.createCell(1);
		sh2head.setHeightInPoints(22);
		cell.setCellValue("ANT MATRICULATION SCHOOL");
		spreadsheet2.addMergedRegion(new CellRangeAddress(0, 0, 1, 5));
		
		stylehead=workbook.createCellStyle();
        stylehead.setFillPattern(CellStyle.SOLID_FOREGROUND);
        stylehead.setAlignment(CellStyle.ALIGN_CENTER);
              
        // Setting font to style
        stylehead.setFont(fonthead);
           
        // Setting cell style
        cell.setCellStyle(stylehead);
       //sheet 2 ends
        
                      
        
        //sheet 1
        XSSFRow type=spreadsheet.createRow(1);
		for (int j = 2; j <= 5; ++j) {
			cell = type.createCell(j);
		    cell.setCellStyle(stpurpose);
		    if (i == 8) {
		        cell.setCellValue("Teaching Staffs List");
		        
		    } 
		}
		spreadsheet.addMergedRegion(new CellRangeAddress(1, 1, 2, 5));//1, 1, 2, 3
		
		//sheet 2
		XSSFRow sh2type=spreadsheet2.createRow(1);
		for (int j = 2; j <= 5; ++j) {
			cell = sh2type.createCell(j);
		    cell.setCellStyle(stpurpose);
		    if (i == 8) {
		        cell.setCellValue("Non Teaching Staffs List");
		        
		    } 
		}
		spreadsheet2.addMergedRegion(new CellRangeAddress(1, 1, 2, 5));//1, 1, 2, 3
		// sheet 2 ends
		
			
		//sheet 1
	    
	    cell = row1.createCell(2);
		cell.setCellValue("Date");
		cell = row1.createCell(3);
		cell.setCellValue(Calendar.getInstance());
	      cell.setCellStyle(cellStyle);
	    
	   
			
	  	    //sheet 1 starts
	
			
			
		    
		    
	  	   
		    
		    // TODO work here start with sheet 1 table
	    
	    
	    cell=row3.createCell(1);
		cell.setCellValue("SL. No.");
		cell.setCellStyle(style);
		
		cell = row3.createCell(2);
		cell.setCellValue("STAFF CODE");
		cell.setCellStyle(style);
		
		cell = row3.createCell(3);
		cell.setCellValue("STAFF NAME");
		cell.setCellStyle(style);
		
		cell = row3.createCell(4);
		cell.setCellValue("DATE OF BIRTH");
		cell.setCellStyle(style);
				
		cell = row3.createCell(5);
		cell.setCellValue("GENDER");
		cell.setCellStyle(style);
		
		  cell=row3.createCell(6);
			cell.setCellValue("FATHER NAME");
			cell.setCellStyle(style);
			
			cell = row3.createCell(7);
			cell.setCellValue("MOTHER NAME");
			cell.setCellStyle(style);
			
			cell=row3.createCell(8);
			cell.setCellValue("MARITAL STATUS");
			cell.setCellStyle(style);
			
			cell = row3.createCell(9);
			cell.setCellValue("SPOUSE NAME");
			cell.setCellStyle(style);
			
			cell = row3.createCell(10);
			cell.setCellValue("BLOOD GROUP");
			cell.setCellStyle(style);
			
			cell = row3.createCell(11);
			cell.setCellValue("PRIMARY CONTACT NO");
			cell.setCellStyle(style);
					
			cell = row3.createCell(12);
			cell.setCellValue("SECONDARY CONTACT NO");
			cell.setCellStyle(style);
			
			cell = row3.createCell(13);
			cell.setCellValue("AREA NAME");
			cell.setCellStyle(style);
			
			  cell=row3.createCell(14);
				cell.setCellValue("COMMUNICATION ADDRESS");
				cell.setCellStyle(style);
				
				cell = row3.createCell(15);
				cell.setCellValue("PERMANENT ADDRESS");
				cell.setCellStyle(style);
				
				cell=row3.createCell(16);
				cell.setCellValue("DATE OF JOIN");
				cell.setCellStyle(style);
				
				cell = row3.createCell(17);
				cell.setCellValue("ACCOUNT HOLDER NAME");
				cell.setCellStyle(style);
				
				cell = row3.createCell(18);
				cell.setCellValue("BANK NAME");
				cell.setCellStyle(style);
						
				cell = row3.createCell(19);
				cell.setCellValue("ACCOUNT NO.");
				cell.setCellStyle(style);
				
				  cell=row3.createCell(20);
					cell.setCellValue("IFSC");
					cell.setCellStyle(style);
					
					cell = row3.createCell(21);
					cell.setCellValue("AADHAAR NO.");
					cell.setCellStyle(style);	

					cell = row3.createCell(22);
					cell.setCellValue("PAN");
					cell.setCellStyle(style);	
					
					
					StaffsDetailsService cs2 = new StaffsDetailsService();
					//staffstatus="active";
					List<StaffBean> l2 = cs2.getTeachingStaffsDetails(staffstatus);
					Iterator<StaffBean> itr2 = l2.listIterator();
					while (itr2.hasNext()) {
						StaffBean cb2 = (StaffBean) itr2.next();
						
							
						row4 = spreadsheet.createRow(i);
							cell=row4.createCell(1);
							cell.setCellValue(sl_no);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(2);
							cell.setCellValue((String) cb2.getStaffcode());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(3);
							cell.setCellValue((String) cb2.getStaffname());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(4);
							cell.setCellValue((String) cb2.getDateofbirth());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(5);
							cell.setCellValue((String) cb2.getGender());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(6);
							cell.setCellValue((String) cb2.getFathername());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(7);
							cell.setCellValue((String) cb2.getMothername());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(8);
							cell.setCellValue((String) cb2.getMaritalstatus());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(9);
							cell.setCellValue((String) cb2.getSpousename());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(10);
							cell.setCellValue((String) cb2.getBloodgroup());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(11);
							cell.setCellValue((String) cb2.getStaffcontactno());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(12);
							cell.setCellValue((String) cb2.getStafsecondaryno());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(13);
							cell.setCellValue((String) cb2.getVillagename());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(14);
							cell.setCellValue((String) cb2.getCorresaddress());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(15);
							cell.setCellValue((String) cb2.getPermanentaddress());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(16);
							cell.setCellValue((String) cb2.getDateofjoin());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(17);
							cell.setCellValue((String) cb2.getAccholdername());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(18);
							cell.setCellValue((String) cb2.getBankname());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(19);
							cell.setCellValue((String) cb2.getAccountno());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(20);
							cell.setCellValue((String) cb2.getIfsccode());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(21);
							cell.setCellValue((String) cb2.getAadhaarno());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=row4.createCell(22);
							cell.setCellValue((String) cb2.getPan());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
													
							
							/*cell=row4.createCell(7);
							cell.setCellValue((String) cb2.getMothername());
							String amount=cell.getStringCellValue();
							cell.setCellFormula("VALUE("+amount+")");*/
							fev.evaluateInCell(cell);
							
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							i++;
							sl_no++;
					}
			//sheet 1 ends
			
			//sheet 2 starts
					
					
					
			  	
				
				cell=sh2row7.createCell(1);
				cell.setCellValue("SL. No.");
				cell.setCellStyle(style);
				
				cell = sh2row7.createCell(2);
				cell.setCellValue("STAFF CODE");
				cell.setCellStyle(style);
				
				cell = sh2row7.createCell(3);
				cell.setCellValue("STAFF NAME");
				cell.setCellStyle(style);
				
				cell = sh2row7.createCell(4);
				cell.setCellValue("DATE OF BIRTH");
				cell.setCellStyle(style);
						
				cell = sh2row7.createCell(5);
				cell.setCellValue("GENDER");
				cell.setCellStyle(style);
				
				  cell=sh2row7.createCell(6);
					cell.setCellValue("FATHER NAME");
					cell.setCellStyle(style);
					
					cell = sh2row7.createCell(7);
					cell.setCellValue("MOTHER NAME");
					cell.setCellStyle(style);
					
					cell=sh2row7.createCell(8);
					cell.setCellValue("MARITAL STATUS");
					cell.setCellStyle(style);
					
					cell = sh2row7.createCell(9);
					cell.setCellValue("SPOUSE NAME");
					cell.setCellStyle(style);
					
					cell = sh2row7.createCell(10);
					cell.setCellValue("BLOOD GROUP");
					cell.setCellStyle(style);
					
					cell = sh2row7.createCell(11);
					cell.setCellValue("PRIMARY CONTACT NO");
					cell.setCellStyle(style);
							
					cell = sh2row7.createCell(12);
					cell.setCellValue("SECONDARY CONTACT NO");
					cell.setCellStyle(style);
					
					cell = sh2row7.createCell(13);
					cell.setCellValue("AREA NAME");
					cell.setCellStyle(style);
					
					  cell=sh2row7.createCell(14);
						cell.setCellValue("COMMUNICATION ADDRESS");
						cell.setCellStyle(style);
						
						cell = sh2row7.createCell(15);
						cell.setCellValue("PERMANENT ADDRESS");
						cell.setCellStyle(style);
						
						cell=sh2row7.createCell(16);
						cell.setCellValue("DATE OF JOIN");
						cell.setCellStyle(style);
						
						cell = sh2row7.createCell(17);
						cell.setCellValue("ACCOUNT HOLDER NAME");
						cell.setCellStyle(style);
						
						cell = sh2row7.createCell(18);
						cell.setCellValue("BANK NAME");
						cell.setCellStyle(style);
								
						cell = sh2row7.createCell(19);
						cell.setCellValue("ACCOUNT NO.");
						cell.setCellStyle(style);
						
						  cell=sh2row7.createCell(20);
							cell.setCellValue("IFSC");
							cell.setCellStyle(style);
							
							cell = sh2row7.createCell(21);
							cell.setCellValue("AADHAAR NO.");
							cell.setCellStyle(style);	

							cell = sh2row7.createCell(22);
							cell.setCellValue("PAN");
							cell.setCellStyle(style);	
			
					StaffsDetailsService cs3 = new StaffsDetailsService();
					List<StaffBean> l3 = cs3.getNonTeachingStaffsDetails(staffstatus);
					Iterator<StaffBean> itr3 = l3.listIterator();
					while (itr3.hasNext()) {
						StaffBean cb3 = (StaffBean) itr3.next();
													
							sh2row7 = spreadsheet2.createRow(a);
							cell=sh2row7.createCell(1);
							cell.setCellValue(psl_no);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(2);
							cell.setCellValue((String) cb3.getStaffcode());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(3);
							cell.setCellValue((String) cb3.getStaffname());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(4);
							cell.setCellValue((String) cb3.getDateofbirth());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(5);
							cell.setCellValue((String) cb3.getGender());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(6);
							cell.setCellValue((String) cb3.getFathername());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(7);
							cell.setCellValue((String) cb3.getMothername());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(8);
							cell.setCellValue((String) cb3.getMaritalstatus());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(9);
							cell.setCellValue((String) cb3.getSpousename());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(10);
							cell.setCellValue((String) cb3.getBloodgroup());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(11);
							cell.setCellValue((String) cb3.getStaffcontactno());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(12);
							cell.setCellValue((String) cb3.getStafsecondaryno());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(13);
							cell.setCellValue((String) cb3.getVillagename());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(14);
							cell.setCellValue((String) cb3.getCorresaddress());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(15);
							cell.setCellValue((String) cb3.getPermanentaddress());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(16);
							cell.setCellValue((String) cb3.getDateofjoin());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(17);
							cell.setCellValue((String) cb3.getAccholdername());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(18);
							cell.setCellValue((String) cb3.getBankname());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(19);
							cell.setCellValue((String) cb3.getAccountno());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(20);
							cell.setCellValue((String) cb3.getIfsccode());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(21);
							cell.setCellValue((String) cb3.getAadhaarno());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							cell=sh2row7.createCell(22);
							cell.setCellValue((String) cb3.getPan());
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							
							sfr.setWrapText(true);
							cell.setCellStyle(sfr);
							a++;
							psl_no++;
						}
						//sheet 2 ends
					
					/*//sheet 3 begins
					
					cell=sh3row7.createCell(1);
					cell.setCellValue("SL. No.");
					cell.setCellStyle(style);
					
					cell = sh3row7.createCell(2);
					cell.setCellValue("PURCHASE PARTY NAME");
					cell.setCellStyle(style);
					
					 cell=sh3row7.createCell(3);
						cell.setCellValue("TRANSACTION DATE");
						cell.setCellStyle(style);
						
						cell=sh3row7.createCell(4);
						cell.setCellValue("INVOICE NO");
						cell.setCellStyle(style);
						
						cell = sh3row7.createCell(5);
						cell.setCellValue("AMOUNT");
						cell.setCellStyle(style);
				
						PurchasePartyPaidAmountService cs5 = new PurchasePartyPaidAmountService();
						List<PurchasePartyPaidAmountReceipt> l5 = cs5.getReportBankWise(actyid,fromdate,todate);
						Iterator<PurchasePartyPaidAmountReceipt> itr5 = l5.listIterator();
						while (itr5.hasNext()) {
							PurchasePartyPaidAmountReceipt cb5 = (PurchasePartyPaidAmountReceipt) itr5.next();
							
								
								sh3row7 = spreadsheet3.createRow(a);
								cell=sh3row7.createCell(1);
								cell.setCellValue(psl_no);
								cell.setCellStyle(sfr);
								
								cell=sh3row7.createCell(2);
								cell.setCellValue((String) cb5.getPurchasepartyname());
								sfr.setWrapText(true);
								cell.setCellStyle(sfr);
								
								cell=sh3row7.createCell(3);
								cell.setCellValue((String) cb5.getTransactiondate());
								sfr.setWrapText(true);
								cell.setCellStyle(sfr);
								
								cell=sh3row7.createCell(4);
								cell.setCellValue((String) cb5.getInvoiceno());
								sfr.setWrapText(true);
								cell.setCellStyle(sfr);
								
								cell=sh3row7.createCell(5);
								cell.setCellValue((String) cb5.getPaidamount());
								String amount=cell.getStringCellValue();
								cell.setCellFormula("VALUE("+amount+")");
								fev.evaluateInCell(cell);
								
								sfr.setWrapText(true);
								cell.setCellStyle(sfr);
								a++;
								psl_no++;
							}
					
					//sheet 3 ends
						
						//sheet 4 begins
						
						cell=sh4row7.createCell(1);
						cell.setCellValue("SL. No.");
						cell.setCellStyle(style);
						
						cell = sh4row7.createCell(2);
						cell.setCellValue("SERVICE PARTY NAME");
						cell.setCellStyle(style);
						
						 cell=sh4row7.createCell(3);
							cell.setCellValue("TRANSACTION DATE");
							cell.setCellStyle(style);
							
							cell=sh4row7.createCell(4);
							cell.setCellValue("INVOICE NO");
							cell.setCellStyle(style);
							
							cell = sh4row7.createCell(5);
							cell.setCellValue("AMOUNT");
							cell.setCellStyle(style);
					
							ServicePartyPaidAmountService cs7 = new ServicePartyPaidAmountService();
							List<ServicePartyPaidAmtReceiptBean> l7 = cs7.getReportBankWise(actyid,fromdate,todate);
							Iterator<ServicePartyPaidAmtReceiptBean> itr7 = l7.listIterator();
							while (itr7.hasNext()) {
								ServicePartyPaidAmtReceiptBean cb7 = (ServicePartyPaidAmtReceiptBean) itr7.next();
																	
									sh4row7 = spreadsheet4.createRow(sa);
									cell=sh4row7.createCell(1);
									cell.setCellValue(spsl_no);
									cell.setCellStyle(sfr);
									
									cell=sh4row7.createCell(2);
									cell.setCellValue((String) cb7.getServicepartyname());
									sfr.setWrapText(true);
									cell.setCellStyle(sfr);
									
									cell=sh4row7.createCell(3);
									cell.setCellValue((String) cb7.getTransactiondate());
									sfr.setWrapText(true);
									cell.setCellStyle(sfr);
									
									cell=sh4row7.createCell(4);
									cell.setCellValue((String) cb7.getInvoiceno());
									sfr.setWrapText(true);
									cell.setCellStyle(sfr);
									
									cell=sh4row7.createCell(5);
									cell.setCellValue((String) cb7.getPaidamount());
									String amount=cell.getStringCellValue();
									cell.setCellFormula("VALUE("+amount+")");
									fev.evaluateInCell(cell);
									
									sfr.setWrapText(true);
									cell.setCellStyle(sfr);
									sa++;
									spsl_no++;
								}
						
						//sheet 4 ends
						
							//sheet 5 begins
							
							cell=sh5row7.createCell(1);
							cell.setCellValue("SL. No.");
							cell.setCellStyle(style);
							
							cell = sh5row7.createCell(2);
							cell.setCellValue("SERVICE PARTY NAME");
							cell.setCellStyle(style);
							
							 cell=sh5row7.createCell(3);
								cell.setCellValue("TRANSACTION DATE");
								cell.setCellStyle(style);
								
								cell=sh5row7.createCell(4);
								cell.setCellValue("INVOICE NO");
								cell.setCellStyle(style);
								
								cell = sh5row7.createCell(5);
								cell.setCellValue("AMOUNT");
								cell.setCellStyle(style);
						
								SalesPartyPaidAmountService cs9 = new SalesPartyPaidAmountService();
								List<SalesPartyReceiAmtReceiptBean> l9 = cs9.getReportBankWise(actyid,fromdate,todate);
								Iterator<SalesPartyReceiAmtReceiptBean> itr9 = l9.listIterator();
								while (itr9.hasNext()) {
									SalesPartyReceiAmtReceiptBean cb9 = (SalesPartyReceiAmtReceiptBean) itr9.next();
																	
										sh5row7 = spreadsheet5.createRow(ssa);
										cell=sh5row7.createCell(1);
										cell.setCellValue(sspsl_no);
										cell.setCellStyle(sfr);
										
										cell=sh5row7.createCell(2);
										cell.setCellValue((String) cb9.getSalespartyname());
										sfr.setWrapText(true);
										cell.setCellStyle(sfr);
										
										cell=sh5row7.createCell(3);
										cell.setCellValue((String) cb9.getTransactiondate());
										sfr.setWrapText(true);
										cell.setCellStyle(sfr);
										
										cell=sh5row7.createCell(4);
										cell.setCellValue((String) cb9.getInvoiceno());
										sfr.setWrapText(true);
										cell.setCellStyle(sfr);
										
										cell=sh5row7.createCell(5);
										cell.setCellValue((String) cb9.getReceivedamt());
										String amount=cell.getStringCellValue();
										cell.setCellFormula("VALUE("+amount+")");
										fev.evaluateInCell(cell);
										
										sfr.setWrapText(true);
										cell.setCellStyle(sfr);
										ssa++;
										sspsl_no++;
									}
							
							//sheet 5 ends
							
								//sheet 6 begins
								
								cell=sh6row7.createCell(1);
								cell.setCellValue("SL. No.");
								cell.setCellStyle(style);
								
								cell=sh6row7.createCell(2);
								cell.setCellValue("TRANSACTION DATE");
								cell.setCellStyle(style);
									
									cell=sh6row7.createCell(3);
									cell.setCellValue("TYPE");
									cell.setCellStyle(style);
									
									cell = sh6row7.createCell(4);
									cell.setCellValue("AMOUNT");
									cell.setCellStyle(style);
									
									cell = sh6row7.createCell(5);
									cell.setCellValue("DESCRIPTION");
									cell.setCellStyle(style);
							
									AccountLedgerService cs11 = new AccountLedgerService();
									List<AccountLedgerBean> l11 = cs11.getSelfTransfer(actyid,fromdate,todate);
									Iterator<AccountLedgerBean> itr11 = l11.listIterator();
									while (itr11.hasNext()) {
										AccountLedgerBean cb = (AccountLedgerBean) itr11.next();
																	
											sh6row7 = spreadsheet6.createRow(sssa);
											cell=sh6row7.createCell(1);
											cell.setCellValue(ssspsl_no);
											cell.setCellStyle(sfr);
											
											cell=sh6row7.createCell(2);
											cell.setCellValue((String) cb.getDatevalue());
											sfr.setWrapText(true);
											cell.setCellStyle(sfr);
											
											cell=sh6row7.createCell(3);
											cell.setCellValue((String) cb.getAmounttype());
											sfr.setWrapText(true);
											cell.setCellStyle(sfr);
											
											cell=sh6row7.createCell(4);
											cell.setCellValue((String) cb.getAmount());
											String amount=cell.getStringCellValue();
											cell.setCellFormula("VALUE("+amount+")");
											fev.evaluateInCell(cell);
											//sfr.setWrapText(true);
											cell.setCellStyle(sfr);
											
											cell=sh6row7.createCell(5);
											cell.setCellValue((String) cb.getDescription());
											sfr.setWrapText(true);
											cell.setCellStyle(sfr);
											
											
											sssa++;
											ssspsl_no++;
										}
								
								//sheet 6 ends
								*/
		ByteArrayOutputStream bos = new ByteArrayOutputStream();
		try {
			workbook.write(bos);
		} catch (Exception e) {
			e.printStackTrace();
		}
		finally
			{
			bos.flush();
			bos.close();
			}
		byte[] bytes = bos.toByteArray();
		response.getOutputStream().write(bytes);
		
	}
}
