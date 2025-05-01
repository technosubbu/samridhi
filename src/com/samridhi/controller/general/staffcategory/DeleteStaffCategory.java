package com.samridhi.controller.general.staffcategory;

import java.io.IOException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.staffcategory.StaffCategoryBean;
import com.samridhi.service.general.staffcategory.StaffCategoryService;
import org.apache.log4j.Logger;

public class DeleteStaffCategory extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(DeleteStaffCategory.class);
	
  protected void doPost(HttpServletRequest request, HttpServletResponse response) {
		
		
		String[] a=	request.getParameterValues("values");
		//System.out.println(a);
		StaffCategoryService cs=new StaffCategoryService();
		String value="";
		
		StaffCategoryBean sb=null;
		StaffCategoryBean sbean=new StaffCategoryBean();
		
		for(String aa:a)
		{
			/*System.out.println(aa+" :value get from for loop");*/
			sb=new StaffCategoryBean();
			value=aa;
			sb.setStcatid(value);
			 sbean= cs.deleteStaffCategory(sb);
			 
			}
		
	   if(!(sbean.getStcatid()==null))
	   {
		  /* System.out.println(sbean.getDepid()+": from dao");*/
		   try {
			response.sendRedirect("staffcategory.jsp?delmessage="+1);
		} catch (IOException e) {
			log.info(e);
			log.error(e.getMessage());
			e.printStackTrace();
		}
		   return;
	   }
	   	}
	}