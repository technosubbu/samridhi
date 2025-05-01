package com.samridhi.controller.general.academicyear;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;


import com.samridhi.bean.general.academicyear.AcademicyearBean;
import com.samridhi.service.general.academicyear.AcademicYearService;
import org.apache.log4j.Logger;
public class UpdateAcademicYear extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
	final static Logger log = Logger.getLogger(UpdateAcademicYear.class);
    public UpdateAcademicYear() {
        super();
      
    }

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response){
		
		
		String a=request.getParameter("gacadid");
		String b=request.getParameter("abbrevation");
		String d=request.getParameter("description");
		String e=request.getParameter("depstatus");
					
		AcademicyearBean bb=new AcademicyearBean();
		bb.setAcadid(a);
		bb.setAcademicyear(b);
		bb.setDescription(d);
		bb.setStatus(e);
			
		AcademicYearService bs=new AcademicYearService();
		AcademicyearBean bbean=bs.updateAcademicYear(bb);
	
		 if(bbean.getAcadid()!=null)
		   {
			  try {
				response.sendRedirect("academicyear.jsp?updatemess="+b);
			} catch (IOException e1) {
				log.info(e1);
				log.error(e1.getMessage());
				e1.printStackTrace();
			}
				return;
			  
		   }
			
	}

}
