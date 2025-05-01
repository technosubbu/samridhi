package com.samridhi.controller.general.staffcategory;

import java.io.IOException;

import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;


import com.samridhi.bean.general.staffcategory.StaffCategoryBean;
import com.samridhi.service.general.staffcategory.StaffCategoryService;
import org.apache.log4j.Logger;
public class UpdateStaffCategory extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
	final static Logger log = Logger.getLogger(UpdateStaffCategory.class);
    public UpdateStaffCategory() {
        super();
      
    }

	protected void doPost(HttpServletRequest request, HttpServletResponse response){
		
		
		String a=request.getParameter("stcatid");
		String b=request.getParameter("staffcategory");
		String d=request.getParameter("description");
		String e=request.getParameter("depstatus");
					
		StaffCategoryBean bb=new StaffCategoryBean();
		bb.setStcatid(a);
		bb.setStaffcategory(b);
		bb.setDescription(d);
		bb.setStatus(e);
			
		StaffCategoryService bs=new StaffCategoryService();
		StaffCategoryBean bbean=bs.updatestaffcategoryName(bb);
	
		 if(bbean.getStcatid()!=null)
		   {
			  try {
				response.sendRedirect("staffcategory.jsp?updatemess="+b);
			} catch (IOException e1) {
				log.info(e1);
				log.error(e1.getMessage());
				e1.printStackTrace();
			}
				return;
			  
		   }
			
	}

}
