package com.samridhi.controller.general.academicyear;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.academicyear.AcademicyearBean;

import com.samridhi.service.general.academicyear.AcademicYearService;
import org.apache.log4j.Logger;
@WebServlet("/AddAcademicYear")
public class AddAcademicYear extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(AddAcademicYear.class);
    
    public AddAcademicYear() {
        super();
     
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) {
				

			AcademicYearService cs=new AcademicYearService();
			AcademicyearBean sb=new AcademicyearBean();
			
			String academicyear=request.getParameter("academicyear");
			String description=request.getParameter("description");
			//String status=request.getParameter("depstatus");
			String status="inactive";
			/*System.out.println("Name: "+abbrevation+" shopname: "+description+"description: "+depcode+"status"+status);*/
						
			sb.setAcademicyear(academicyear);
			sb.setDescription(description);
			sb.setStatus(status);
						
			
			AcademicyearBean bbean = null;
								try {
									bbean = cs.createNewAcademicYear(sb);
								} catch (Exception e) {
									log.info(e);
									log.error(e.getMessage());
									e.getMessage();
								}
								if(bbean!=null)
								{
								/*System.out.println(bbean+": if statement");*/
								try {
									response.sendRedirect("academicyear.jsp?message="+academicyear);
								} catch (IOException e) {
									log.info(e);
									log.error(e.getMessage());
									e.printStackTrace();
								}
								}
								else
								{
									/*System.out.println(bbean+": if statement");*/
								try {
									response.sendRedirect("academicyear.jsp?error="+academicyear);
								} catch (IOException e) {
									log.info(e);
									log.error(e.getMessage());
									e.printStackTrace();
								}
									}
	}
		 }