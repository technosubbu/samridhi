package com.samridhi.controller.general.staffcategory;

import java.io.IOException;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;






import com.samridhi.bean.general.staffcategory.StaffCategoryBean;
import com.samridhi.exception.DuplicateEntryException;
import com.samridhi.exception.GetDataNotFoundException;
import com.samridhi.exception.ServiceException;
import com.samridhi.service.general.staffcategory.StaffCategoryService;

import org.apache.log4j.Logger;

@WebServlet("/UpdateStaffCategory")
public class UpdateStaffCategory extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
	final static Logger log = Logger.getLogger(UpdateStaffCategory.class);
    public UpdateStaffCategory() {
        super();
      
    }

	protected void doPost(HttpServletRequest request, HttpServletResponse response)throws ServletException, IOException{
		
		
		StaffCategoryBean bb=new StaffCategoryBean();
		StaffCategoryService bs=new StaffCategoryService();
		String jspPath = "/WEB-INF/portal/staffcategory.jsp";
    	RequestDispatcher dispatcher = request.getRequestDispatcher(jspPath);
    	try{
    	    	
		String a=request.getParameter("stcatid");
		String b=request.getParameter("staffcategory");
		String d=request.getParameter("description");
		String e=request.getParameter("depstatus");
					
		
		bb.setStcatid(a);
		bb.setStaffcategory(b);
		bb.setDescription(d);
		bb.setStatus(e);
			
		
		boolean updateSuccess=bs.updatestaffcategoryName(bb);
	
		if (updateSuccess) {
            log.info("Controller: Staff Category details for '" + bb.getStcatid() + "' updated successfully.");
            request.getSession().setAttribute("successMessage", "Staff Category details for " + bb.getStaffcategory() + " (ID: " + bb.getStcatid() + ") updated successfully!");
        } else {
            
            log.warn("Controller: Staff Category details for staffid '" + bb.getStcatid() + "' could not be updated due to an unknown reason (service returned false).");
            request.getSession().setAttribute("errorMessage", "Failed to update Staff Category details for " + bb.getStaffcategory() + ". Please try again.");
        }
                       
                // Always forward to the JSP, as there's no special partial content logic anymore
                dispatcher.forward(request, response);
                
                //response.sendRedirect(jspPath+"?updatemess=" + b);
               // log.info("Redirecting to: " + contextPath + "/academicyear.jsp?updatemess=" + b);
            } catch (GetDataNotFoundException e) {
                // Specific handling for staff not found (business error)
                log.warn("Controller: " + e.getMessage());
                request.getSession().setAttribute("errorMessage", e.getMessage());
                try {
                	dispatcher.forward(request, response);
    			} catch (IOException e1) {
    				// TODO Auto-generated catch block
    				log.error(e1.getMessage());
    			}
            } catch (DuplicateEntryException e) {
                // Specific handling for duplicate entry (business error)
                log.warn("Controller: " + e.getMessage());
                request.getSession().setAttribute("errorMessage", e.getMessage());
                try {
                	dispatcher.forward(request, response);
    			} catch (IOException e1) {
    				// TODO Auto-generated catch block
    				log.error(e1.getMessage());
    			}
            } catch (ServiceException e) {
                // Generic handling for other service-level errors (e.g., database issues, unexpected business logic fails)
                log.error("Controller: Service error during update class update: " + bb.getStcatid(), e);
                request.getSession().setAttribute("errorMessage", "An internal error occurred: " + e.getMessage());
                try {
                	dispatcher.forward(request, response);
    			} catch (IOException e1) {
    				// TODO Auto-generated catch block
    				log.error(e1.getMessage());
    			}
            } catch (Exception e) {
                // Catch any unexpected general exceptions (e.g., NullPointer, parameter parsing issues)
                log.error("Controller: An unexpected error occurred while processing class name update: " + bb.getStcatid(), e);
                request.getSession().setAttribute("errorMessage", "An unexpected system error occurred. Please contact support.");
                try {
                	dispatcher.forward(request, response);
    			} catch (IOException e1) {
    				// TODO Auto-generated catch block
    				log.error(e1.getMessage());
    			}
            }
        }
    }