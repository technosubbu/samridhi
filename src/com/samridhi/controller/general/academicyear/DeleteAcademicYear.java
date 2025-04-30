package com.logagar.controller.departments;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.logagar.bean.departments.DepartmentsBean;
import com.logagar.service.departments.DepartmentService;
import org.apache.log4j.Logger;



public class DeleteDepartments extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(DeleteDepartments.class);
	
  protected void doPost(HttpServletRequest request, HttpServletResponse response) {
		
		
		String[] a=	request.getParameterValues("values");
		//System.out.println(a);
	DepartmentService cs=new DepartmentService();
		String value="";
		
			DepartmentsBean sb=null;
			DepartmentsBean sbean=new DepartmentsBean();
		
		for(String aa:a)
		{
			/*System.out.println(aa+" :value get from for loop");*/
			sb=new DepartmentsBean();
			value=aa;
			sb.setDepid(value);
			 sbean= cs.deleteDepartment(sb);
			 
			}
		
	   if(!(sbean.getDepid()==null))
	   {
		  /* System.out.println(sbean.getDepid()+": from dao");*/
		   try {
			response.sendRedirect("departments.jsp?delmessage="+1);
		} catch (IOException e) {
			log.info(e);
			log.error(e.getMessage());
			e.printStackTrace();
		}
		   return;
	   }
	   	}
	}