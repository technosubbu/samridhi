package com.samridhi.controller.general.staffcategory;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.samridhi.bean.general.staffcategory.StaffCategoryBean;
import com.samridhi.service.general.staffcategory.StaffCategoryService;
import org.apache.log4j.Logger;

@WebServlet("/AddStaffCategory")
public class AddStaffCategory extends HttpServlet {
	private static final long serialVersionUID = 1L;
	final static Logger log = Logger.getLogger(AddStaffCategory.class);
    
    public AddStaffCategory() {
        super();
     
    }

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		}

	
	protected void doPost(HttpServletRequest request, HttpServletResponse response) {
				

			StaffCategoryService cs=new StaffCategoryService();
			StaffCategoryBean sb=new StaffCategoryBean();
			
			String staffcategory=request.getParameter("staffcategory");
			String description=request.getParameter("description");
			//String status=request.getParameter("depstatus");
			String status="active";
			/*System.out.println("Name: "+abbrevation+" shopname: "+description+"description: "+depcode+"status"+status);*/
						
			sb.setStaffcategory(staffcategory);
			sb.setDescription(description);
			sb.setStatus(status);
						
			
			StaffCategoryBean bbean = null;
								try {
									bbean = cs.createNewStaffCategory(sb);
								} catch (Exception e) {
									log.info(e);
									log.error(e.getMessage());
									e.getMessage();
								}
								if(bbean!=null)
								{
								/*System.out.println(bbean+": if statement");*/
								try {
									response.sendRedirect("staffcategory.jsp?message="+staffcategory);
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
									response.sendRedirect("staffcategory.jsp?error="+staffcategory);
								} catch (IOException e) {
									log.info(e);
									log.error(e.getMessage());
									e.printStackTrace();
								}
									}
	}
		 }