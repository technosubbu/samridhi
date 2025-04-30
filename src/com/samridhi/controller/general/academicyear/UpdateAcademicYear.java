package com.logagar.controller.departments;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;


import com.logagar.bean.departments.DepartmentsBean;
import com.logagar.service.departments.DepartmentService;
import org.apache.log4j.Logger;
public class UpdateDepartmentDetails extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
	final static Logger log = Logger.getLogger(UpdateDepartmentDetails.class);
    public UpdateDepartmentDetails() {
        super();
      
    }

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response){
		
		
		String a=request.getParameter("gdepid");
		String b=request.getParameter("abbrevation");
		String c=request.getParameter("depcode");
		String d=request.getParameter("description");
		String e=request.getParameter("depstatus");
					
		DepartmentsBean bb=new DepartmentsBean();
		bb.setDepid(a);
		bb.setDepname(b);
		bb.setDescription(d);
		bb.setDepcode(c);
		bb.setStatus(e);
			
		DepartmentService bs=new DepartmentService();
		DepartmentsBean bbean=bs.UpdateDepartmentDetails(bb);
	
		 if(bbean.getDepid()!=null)
		   {
			  try {
				response.sendRedirect("departments.jsp?updatemess="+b);
			} catch (IOException e1) {
				log.info(e1);
				log.error(e1.getMessage());
				e1.printStackTrace();
			}
				return;
			  
		   }
			
	}

}
