package com.samridhi.controller.general.academicyear;

import java.io.IOException;


import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.academicyear.AcademicyearBean;
import com.samridhi.service.general.academicyear.AcademicYearService;
import org.apache.log4j.Logger;



public class DeleteAcademicYear extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(DeleteAcademicYear.class);
	
  protected void doPost(HttpServletRequest request, HttpServletResponse response) {
		
		
		String[] a=	request.getParameterValues("values");
		System.out.println(a);
		AcademicYearService cs=new AcademicYearService();
		String value="";
		
		AcademicyearBean sb=null;
		AcademicyearBean sbean=new AcademicyearBean();
		
		for(String aa:a)
		{
			/*System.out.println(aa+" :value get from for loop");*/
			sb=new AcademicyearBean();
			value=aa;
			sb.setAcadid(value);
			 sbean= cs.deleteAcademicYear(sb);
			 
			}
		
	   if(!(sbean.getAcadid()==null))
	   {
		  /* System.out.println(sbean.getDepid()+": from dao");*/
		   try {
			response.sendRedirect("academicyear.jsp?delmessage="+1);
		} catch (IOException e) {
			log.info(e);
			log.error(e.getMessage());
			e.printStackTrace();
		}
		   return;
	   }
	   	}
	}